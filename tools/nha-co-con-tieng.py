"""The short English sentences of a family tool, spoken by a machine (Kokoro, an open voice that runs on this computer).

    <python with kokoro_onnx> tools/nha-co-con-tieng.py <model folder> <tool folder> name="Sentence." [name="Sentence." ...]

Writes <tool folder>/tieng/<name>.m4a. Needs macOS (afconvert). The page must say that the voice is a machine.
"""
import pathlib, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

model, tool, *lines = sys.argv[1:]
voice = Kokoro(f"{model}/kokoro-v1.0.onnx", f"{model}/voices-v1.0.bin")
out = pathlib.Path(tool) / "tieng"
out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
    for name, words in (line.split("=", 1) for line in lines):
        sound, rate = voice.create(words, voice="af_heart", speed=0.82, lang="en-us")
        sound = np.concatenate([np.zeros(int(rate * .12)), sound * (.85 / np.abs(sound).max()), np.zeros(int(rate * .2))])
        sf.write(f"{tmp}/{name}.wav", sound, rate)
        subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", f"{tmp}/{name}.wav", str(out / f"{name}.m4a")], check=True)
        print(name, round(len(sound) / rate, 2), "s", (out / f"{name}.m4a").stat().st_size, "bytes")
