// Every pack, in the groups of the menu. A new pack: add it here (the menu fits five or six to a group), give it a colour in
// hieu-nhau.css and six pictures in art.js.
import friends from "./ban-be.js";
import venting from "./than-tho.js";
import quarrel from "./gian-nhau-roi.js";
import secrets from "./dung-ke-ai-nha.js";
import longTime from "./lau-qua-khong-gap.js";
import parents from "./ba-me.js";
import tet from "./tet.js";
import siblings from "./anh-chi-em.js";
import growing from "./lon-roi-nha.js";
import othersChild from "./con-nha-nguoi-ta.js";
import school from "./di-hoc.js";
import phone from "./dien-thoai.js";
import hobbies from "./me-du-lam.js";
import skills from "./tai-le.js";
import rules from "./ai-noi-vay.js";
import leaving from "./sap-di-xa.js";
import nine from "./cuoi-lop-9.js";
import lastYear from "./nam-cuoi.js";

export const GROUPS = [
  { title: "Với bạn", packs: [friends, venting, quarrel, secrets, longTime, nine] },
  { title: "Ở nhà", packs: [parents, tet, siblings, growing, othersChild, leaving] },
  { title: "Chuyện mình", packs: [school, lastYear, phone, hobbies, skills, rules] }
];
