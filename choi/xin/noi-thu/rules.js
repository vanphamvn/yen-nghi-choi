// Nói thử: every word of the game and its rules, without any page code. {ai} and {Ai} become mẹ, ba or bà (say() in chung.js).
//
// A worry:
//   worry   after "Trong bụng {ai} lo:"        hint    how B plays it
//   first   the first "không", out loud        about   after "{Ai} lo ", when the reveal needs a general line
//   missed  the reveal when B heard nothing    asked   the reveal when somebody asked what the worry is
//   aloud   alone: the adult says the worry    guess + offer   the sentence worth using tonight; alone, offer is also a reply
//   clear   the plain facts already answer this worry
//   best    alone: the furthest the adult goes, however well it was asked ("once" or "later"). We never promise a yes.
//   eased   alone: the answer to offer, where the usual one does not fit
export const TALKS = {
  "sinh-nhat": {
    open: "{Ai} ơi, con xin đi sinh nhật bạn.",
    clearTap: "Nói rõ đi đâu, với ai, mấy giờ về", compareTap: "“Nhà người ta ai cũng cho!”",
    clear: "Con đi từ 5 giờ tới 8 giờ. Có bốn đứa lớp con đi chung.",
    compare: "Nhà người ta ai cũng cho!", compared: "Nhà nào? Đưa số đây {ai} hỏi thử.",
    give: "Vậy con về sớm hơn nửa tiếng cũng được.",
    trial: "Cho con thử một lần này thôi, rồi mình nói lại.",
    worries: [
      { worry: "tối về đường vắng, không biết ai chở.", hint: "Nghe nói rõ ai chở về thì bớt lo liền.", first: "Không. Tối rồi đi đâu.", about: "chuyện đi về",
        missed: "{Ai} lo chuyện đi về. Nãy giờ nói toàn chuyện bánh kem.", asked: "Hỏi một câu là ra chuyện đi về. Khỏi đoán tới sáng.",
        aloud: "Tối đường vắng. Rồi ai chở con về?", guess: "{Ai} lo lúc con về phải không?", offer: "Để con hỏi rõ ai chở, rồi con nói {ai} nghe." },
      { worry: "không biết nhà bạn đó ở đâu, có người lớn ở nhà không.", hint: "Có địa chỉ, có người lớn ở nhà là dịu xuống.", first: "Không. Bạn nào mà {ai} chưa nghe tên.", about: "chuyện nhà bạn đó ở đâu",
        missed: "{Ai} chỉ cần cái địa chỉ. Nãy giờ mới nghe được cái bánh mấy tầng.", asked: "Hỏi rồi mới biết: {ai} cần một cái địa chỉ, với tên một người lớn.",
        aloud: "Nhà bạn đó ở đâu? Có người lớn ở nhà không?", guess: "{Ai} chưa biết nhà bạn con phải không?", offer: "Để con xin địa chỉ, với số của ba mẹ bạn cho {ai}.", clear: true },
      { worry: "bữa trước hẹn 8 giờ, 9 giờ mới về.", hint: "Người kia tự nhắc chuyện bữa trước thì mềm lại.", first: "Không. Hẹn với con mệt lắm.", about: "chuyện về trễ bữa trước",
        missed: "{Ai} còn nhớ vụ về trễ bữa trước. Người về trễ thì quên rồi.", asked: "Hỏi mới nhớ ra: bữa trước trễ một tiếng. {Ai} nhớ giùm rồi.",
        aloud: "Bữa trước hẹn 8 giờ, 9 giờ mới thấy mặt.", guess: "{Ai} sợ con về trễ phải không?", offer: "Có trễ thì con gọi trước, không đợi {ai} gọi." },
      { worry: "mai có bài kiểm tra, mà chưa thấy mở tập ra.", hint: "Nhắc chuyện học trước thì mới chịu nghe chuyện chơi.", first: "Không. Mở tập ra chưa mà đi.", about: "bài kiểm tra", best: "once",
        missed: "{Ai} lo bài kiểm tra. Cuốn tập nằm trên bàn, nãy giờ không ai nhắc tới nó.", asked: "Có hỏi, nên cuốn tập mới được nhắc tên.",
        aloud: "Mai kiểm tra rồi, mà {ai} chưa thấy con mở tập.", guess: "{Ai} lo chuyện học của con phải không?", offer: "Con học xong, đưa {ai} coi, rồi con mới đi." },
      { worry: "con có chuyện gì cũng kể bạn trước, {ai} biết sau cùng.", hint: "Chỉ cần được hỏi một câu là vui lại.", first: "Không. Giờ mới nói hả?", about: "mình là người biết sau cùng",
        missed: "{Ai} buồn vì biết sau cùng. Cả nhóm chat biết từ thứ Tư.", asked: "Được hỏi một câu, {ai} vui lại phân nửa. Phân nửa kia là tại biết trễ.",
        aloud: "Cả nhóm bạn con biết hết rồi mới tới {ai}.", guess: "{Ai} buồn vì con nói trễ phải không?", offer: "Lần sau có chuyện gì con nói {ai} trước." }
    ]
  },
  "ve-tre": {
    open: "{Ai} ơi, bữa đó con xin về trễ một tiếng.",
    clearTap: "Nói rõ ở đâu, với ai, mấy giờ về", compareTap: "“Bạn con đứa nào cũng được!”",
    clear: "Con ở nhà bạn. Trễ đúng một tiếng, không hơn phút nào.",
    compare: "Bạn con đứa nào cũng được!", compared: "Vậy chắc nhà tụi nó cũng đang ngồi chờ y như {ai}.",
    give: "Vậy nửa tiếng thôi cũng được.",
    trial: "Cho con thử một bữa thôi, rồi mình nói lại.",
    worries: [
      { worry: "giờ đó đường tối, con đạp xe về một mình.", hint: "Nghe có người về chung thì dịu xuống.", first: "Không. Giờ đó ngoài đường còn ai.", about: "khúc đường về",
        missed: "{Ai} lo khúc đường tối. Nãy giờ chỉ nghe là đang vui.", asked: "Hỏi rồi mới biết: {ai} không sợ trễ, {ai} sợ khúc đường tối.",
        aloud: "Giờ đó đường tối thui, con đạp xe một mình hả?", guess: "{Ai} lo khúc đường tối phải không?", offer: "Để con kiếm bạn về chung. Không có thì con về đúng giờ cũ." },
      { worry: "phải thức chờ cửa, mà mai còn dậy sớm.", hint: "Nghe hỏi tới giấc ngủ của {ai} là mềm lại.", first: "Không. Ai mà thức chờ cho nổi.", about: "chuyện thức chờ cửa",
        missed: "{Ai} buồn ngủ. Nãy giờ không ai hỏi người chờ cửa là ai.", asked: "Có hỏi mới thấy: có người ngồi chờ cửa, vừa chờ vừa ngáp.",
        aloud: "Con chưa về thì {ai} đâu có ngủ được.", guess: "Con về trễ là {ai} phải thức chờ phải không?", offer: "Bữa nào {ai} phải dậy sớm thì con không xin bữa đó." },
      { worry: "bữa nay một tiếng, bữa sau thành hai tiếng.", hint: "Nghe hẹn đúng một bữa, giờ giấc rõ ràng thì chịu nghe.", first: "Không. Cho một rồi thành hai.", about: "một tiếng đẻ ra hai tiếng", best: "once",
        missed: "{Ai} sợ một tiếng đẻ ra hai tiếng. Nói “chút xíu” thì không ai biết xíu là mấy giờ.", asked: "Hỏi rồi mới biết: {ai} đang tính tới bữa sau nữa kìa.",
        aloud: "Bữa nay một tiếng, bữa sau hai tiếng, rồi sao?", guess: "{Ai} sợ con được một rồi xin hai phải không?", offer: "Con xin đúng bữa này. Con trễ hơn thì lần sau khỏi cho.", clear: true },
      { worry: "trễ mà gọi thì máy con hết pin.", hint: "Nghe hứa gọi trước, sạc pin trước thì bớt lo.", first: "Không. Gọi có ai bắt máy đâu.", about: "chuyện gọi không ai bắt máy",
        missed: "{Ai} lo gọi không ai bắt máy. Trong khi đó, máy ai kia đang còn 4% pin.", asked: "Hỏi rồi mới biết: chuyện lớn vậy mà gỡ bằng cục sạc.",
        aloud: "Trễ mà gọi không được thì {ai} biết kiếm con ở đâu?", guess: "{Ai} sợ gọi con không được phải không?", offer: "Con sạc pin đầy. Tới giờ cũ là con gọi về cho {ai}." },
      { worry: "cả nhà ăn cơm mà cái ghế của con trống.", hint: "Nghe nhắc tới bữa cơm là mềm lại.", first: "Không. Giờ đó nhà ăn cơm.", about: "bữa cơm thiếu một người",
        missed: "{Ai} nhìn cái ghế trống ở bàn cơm. Nãy giờ không ai nhắc tới cơm.", asked: "Hỏi rồi mới biết: {ai} không canh đồng hồ, {ai} canh nồi cơm.",
        aloud: "Cả nhà ăn cơm, cái ghế của con để trống.", guess: "{Ai} muốn con ăn cơm ở nhà phải không?", offer: "Con ăn cơm với nhà xong rồi con mới đi." }
    ]
  },
  "nuoi-meo": {
    open: "{Ai} ơi, con xin nuôi một con mèo.",
    clearTap: "Nói rõ ai cho ăn, ai hốt cát", compareTap: "“Nhà người ta ai cũng có mèo!”",
    clear: "Sáng con cho ăn, chiều con cho ăn. Nó ngủ ngoài hiên.",
    compare: "Nhà người ta ai cũng có mèo!", compared: "Vậy qua nhà người ta chơi với nó cho đỡ ghiền.",
    give: "Vậy khoan nuôi. Con phụ việc nhà một tháng cho {ai} coi trước.",
    trial: "Mình đi coi mèo một bữa thôi, chưa đem về, được không {ai}?",
    worries: [
      { worry: "được mấy bữa, rồi người hốt cát là {ai}.", hint: "Nghe chia việc rõ ràng thì mới tin.", first: "Không. Rồi ai lo cho nó?", about: "chuyện ai hốt cát",
        missed: "{Ai} lo ai hốt cát. Nãy giờ nghe tả lông nó mềm cỡ nào.", asked: "Có hỏi mới tới chuyện hốt cát. Câu này con mèo không trả lời giùm được.",
        aloud: "Mấy bữa đầu con lo. Mấy bữa sau là {ai} hốt cát.", guess: "{Ai} sợ rồi {ai} phải lo hết phải không?", offer: "Con hốt cát mỗi ngày. Con quên bữa nào thì {ai} cứ nhắc thẳng.", clear: true },
      { worry: "lông bay đầy nhà, có người hắt xì hoài.", hint: "Nghe nói ai quét, mèo ở chỗ nào thì nghe tiếp.", first: "Không. Lông không là lông.", about: "chuyện lông mèo",
        missed: "{Ai} lo lông bay tới mâm cơm. Nãy giờ mới nói tới khúc nó kêu meo.", asked: "Hỏi rồi mới biết: {ai} đâu có ghét mèo, {ai} ghét quét lông.",
        aloud: "Lông bay khắp nhà, có người hắt xì thì sao?", guess: "{Ai} lo lông bay trong nhà phải không?", offer: "Con quét nhà mỗi ngày. Mèo không được lên giường, không được lên bàn." },
      { worry: "con mèo hồi trước mất, cả nhà buồn hết một tháng.", hint: "Nghe hỏi thăm con mèo cũ thì kể ra hết.", first: "Thôi. Nhà mình không nuôi nữa.", about: "chuyện con mèo cũ", best: "later",
        missed: "{Ai} còn nhớ con mèo cũ. Nãy giờ nói toàn chuyện con mèo mới.", asked: "Hỏi rồi mới biết: {ai} thương mèo quá nên mới nói không.",
        aloud: "Con mèo hồi trước mất, {ai} buồn cả tháng trời.", guess: "Nuôi rồi lỡ nó mất, {ai} sợ buồn phải không?", offer: "{Ai} kể con nghe chuyện con mèo hồi trước đi.", eased: "Ừ. Nó tên Mướp. Hay nằm ngay chỗ con đang đứng." },
      { worry: "Tết cả nhà về quê thì bỏ nó cho ai.", hint: "Nghe có người trông giùm thì dịu xuống.", first: "Không. Rồi đi đâu cũng vướng.", about: "mấy bữa cả nhà đi vắng",
        missed: "{Ai} lo mấy bữa cả nhà đi vắng. Con mèo đâu có tự mở tủ lấy đồ ăn.", asked: "Hỏi rồi mới biết: {ai} tính tới Tết, còn mình mới tính tới chiều nay.",
        aloud: "Cả nhà về quê mấy ngày thì bỏ nó cho ai?", guess: "{Ai} lo lúc nhà mình đi vắng phải không?", offer: "Để con hỏi trước coi ai trông giùm được, rồi con nói lại." },
      { worry: "con mê hai tuần rồi chán, như mấy con cá hồi trước.", hint: "Nghe xin làm thử trước thì chịu nghe.", first: "Không. Mấy con cá đâu rồi?", about: "con mê rồi mau chán", best: "once",
        missed: "{Ai} nhớ vụ mấy con cá. Nãy giờ không thấy ai dám nhắc.", asked: "Hỏi một câu là mấy con cá hồi trước bơi ra làm chứng.",
        aloud: "Hồi trước xin nuôi cá, rồi ai thay nước?", guess: "{Ai} sợ con mau chán phải không?", offer: "Con qua phụ nhà có mèo một tuần trước, coi con có chán không." }
    ]
  },
  "hoc-dan": {
    open: "{Ai} ơi, con xin đi học một môn con thích.",
    clearTap: "Nói rõ học ở đâu, bữa nào, mấy giờ", compareTap: "“Bạn con đứa nào cũng được học!”",
    clear: "Mỗi tuần hai buổi, chiều thứ Hai với thứ Năm, mỗi buổi một tiếng.",
    compare: "Bạn con đứa nào cũng được học!", compared: "Đứa nào? Kể tên {ai} nghe coi.",
    give: "Vậy một tuần một buổi cũng được.",
    trial: "Cho con vô ngồi thử một buổi thôi, rồi mình nói lại.",
    worries: [
      { worry: "thêm một môn nữa thì con ngủ giờ nào.", hint: "Nghe có chừa giờ ngủ thì mềm lại.", first: "Không. Học nhiêu đó chưa đủ hả?", about: "giấc ngủ của con", clear: true,
        missed: "{Ai} đang đếm giờ ngủ của con. Còn con đang đếm ngày tới lớp mới.", asked: "Hỏi rồi mới biết: {ai} đâu có chê môn đó, {ai} lo con thiếu ngủ.",
        aloud: "Thêm một môn nữa rồi giờ đâu con ngủ?", guess: "{Ai} lo con học nhiều quá phải không?", offer: "Con viết lịch cả tuần ra, mình coi còn trống bữa nào." },
      { worry: "con học được hai buổi rồi bỏ.", hint: "Nghe hẹn rõ học tới chừng nào thì chịu nghe.", first: "Không. Thích được bao lâu?", about: "con học nửa chừng rồi bỏ", best: "once",
        missed: "{Ai} sợ học nửa chừng rồi bỏ. Câu “con thích lắm” thì nhà này nghe quen rồi.", asked: "Hỏi rồi mới biết: {ai} không sợ học, {ai} sợ bỏ.",
        aloud: "Được hai buổi rồi nghỉ, {ai} lạ gì.", guess: "{Ai} sợ con bỏ nửa chừng phải không?", offer: "Con hẹn học đủ hai tháng. Chán thì cũng hết hai tháng con mới nghỉ." },
      { worry: "không biết ai đưa ai rước, giờ đó {ai} bận.", hint: "Nghe có cách tự đi tự về thì dịu xuống.", first: "Không. Giờ đâu mà chạy tới chạy lui.", about: "chuyện đưa rước",
        missed: "{Ai} lo ai đưa ai rước. Môn học thì có rồi, người chở thì chưa.", asked: "Có hỏi mới tới chuyện đưa rước. Đàn hay võ gì cũng phải có người chở.",
        aloud: "Rồi ai đưa ai rước? Giờ đó {ai} bận.", guess: "{Ai} lo chuyện đưa rước phải không?", offer: "Để con kiếm lớp gần nhà, coi con tự đi được không." },
      { worry: "học thêm môn này, mấy môn ở trường tụt xuống.", hint: "Người kia nhắc chuyện ở trường trước thì mềm lại.", first: "Không. Lo học cho xong đi.", about: "mấy môn ở trường", best: "later",
        missed: "{Ai} lo mấy môn ở trường. Môn Toán đứng ngoài cửa nãy giờ, không ai mời vô.", asked: "Có hỏi, nên môn Toán cũng được mời vô nói chuyện.",
        aloud: "Rồi mấy môn ở trường thì sao?", guess: "{Ai} sợ con lơ mấy môn ở trường phải không?", offer: "Môn nào tụt thì con ngừng bên này lại, lo bên đó trước." },
      { worry: "không biết ai dạy, lớp đó ra sao.", hint: "Nghe rủ đi coi lớp thì mềm lại.", first: "Không. Lớp gì nghe lạ hoắc.", about: "chuyện ai dạy, lớp ra sao",
        missed: "{Ai} chưa biết ai dạy. Còn con thì biết luôn bài đầu tiên rồi.", asked: "Hỏi rồi mới biết: {ai} chỉ muốn thấy tận mắt cái lớp.",
        aloud: "Ai dạy, lớp ra sao, {ai} có biết gì đâu.", guess: "{Ai} chưa biết lớp đó ra sao phải không?", offer: "Mình ghé coi lớp một bữa đi {ai}, rồi hãy tính.", eased: "Ừ. Coi thì coi." }
    ]
  },
  "bot-hoc": {
    open: "{Ai} ơi, con xin bớt một buổi học thêm.",
    clearTap: "Nói rõ bớt buổi nào, giờ đó làm gì", compareTap: "“Có ai học nhiều như con đâu!”",
    clear: "Con xin bớt buổi thứ Năm thôi. Mấy buổi kia con vẫn đi.",
    compare: "Có ai học nhiều như con đâu!", compared: "Có. Nhỏ đầu hẻm kìa. Nó cũng nói y như con.",
    give: "Vậy hai tuần con nghỉ một buổi cũng được.",
    trial: "Cho con bớt thử một buổi thôi, rồi mình coi lại.",
    worries: [
      { worry: "bớt rồi con nằm coi điện thoại hết buổi.", hint: "Nghe nói rõ buổi đó làm gì thì chịu nghe.", first: "Không. Bớt rồi ở nhà làm gì?", about: "buổi trống đó vô tay cái điện thoại",
        missed: "{Ai} lo buổi trống đó vô tay cái điện thoại. Cái điện thoại ngồi nghe nãy giờ, không nói gì.", asked: "Hỏi rồi mới biết: {ai} không canh buổi học, {ai} canh cái điện thoại.",
        aloud: "Rồi buổi đó con nằm ôm điện thoại chứ gì?", guess: "{Ai} sợ con rảnh là coi điện thoại phải không?", offer: "Buổi đó con tự học ở nhà, điện thoại con để ngoài bàn.", clear: true },
      { worry: "điểm đang lên, bớt là tụt lại.", hint: "Nghe có hẹn ngày coi lại thì mềm xuống.", first: "Không. Đang ngon lành mà bớt gì.", about: "điểm con tụt lại", best: "once",
        missed: "{Ai} sợ điểm con tụt. Nghe con than mệt thì thương, mà sợ thì vẫn sợ.", asked: "Hỏi rồi mới biết: {ai} nhìn bảng điểm, con nhìn cái lịch. Hai người coi hai tờ giấy.",
        aloud: "Điểm mới lên được chút, bớt rồi tụt thì sao?", guess: "{Ai} sợ điểm con tụt phải không?", offer: "Con bớt một tháng thôi. Điểm tụt thì con đi học lại." },
      { worry: "không biết con mệt thiệt, hay làm biếng bữa nay.", hint: "Nghe kể mệt lúc nào, mệt ra sao thì mềm lại.", first: "Không. Ai đi học mà không mệt.", about: "không biết con mệt tới cỡ nào",
        missed: "{Ai} không biết con mệt cỡ nào. Chữ “mệt” bữa nào cũng nghe nên khó đo.", asked: "Hỏi rồi mới biết: {ai} chỉ muốn nghe con mệt chỗ nào.",
        aloud: "Con mệt thiệt, hay bữa nay làm biếng?", guess: "{Ai} không biết con mệt cỡ nào phải không?", offer: "Để con kể {ai} nghe một tuần của con, từ sáng tới tối." },
      { worry: "lỡ xin thầy cô nhận con rồi, giờ nói bớt thì ngại.", hint: "Nghe người kia chịu tự thưa với thầy cô thì nhẹ người.", first: "Không. Lỡ nói với người ta rồi.", about: "chuyện ăn nói với thầy cô",
        missed: "{Ai} ngại với thầy cô. Nãy giờ không ai hỏi người phải gọi điện là ai.", asked: "Hỏi rồi mới biết: {ai} đâu có khó, {ai} ngại gọi điện cho thầy cô thôi.",
        aloud: "{Ai} lỡ xin thầy cô nhận con rồi. Giờ ăn nói sao đây?", guess: "{Ai} ngại nói lại với thầy cô phải không?", offer: "Con học hết tháng này, rồi con tự thưa với thầy cô." },
      { worry: "bạn con ai cũng học, sợ sau này con tiếc.", hint: "Nghe nói môn nào giữ, môn nào bớt thì chịu nghe.", first: "Không. Người ta học rần rần kìa.", about: "sau này con tiếc", best: "later",
        missed: "{Ai} lo chuyện sau này. Nãy giờ nói có mỗi chuyện tuần này.", asked: "Hỏi rồi mới biết: {ai} cũng đang ngó qua nhà người ta.",
        aloud: "Bạn con ai cũng học. Sau này con tiếc thì sao?", guess: "{Ai} sợ con thua bạn phải không?", offer: "Môn nào yếu thì con giữ. Con chỉ xin bớt môn con theo kịp." }
    ]
  },
  "go-cua": {
    open: "{Ai} ơi, vô phòng con thì {ai} gõ cửa giùm con nha.",
    clearTap: "Nói rõ lúc nào gõ, lúc nào khỏi", compareTap: "“Nhà người ta ai cũng gõ!”",
    clear: "Gõ một tiếng, con dạ là {ai} vô. Chuyện gấp thì khỏi gõ.",
    compare: "Nhà người ta ai cũng gõ!", compared: "Vậy người ta có phải kêu con dậy bốn lần mỗi sáng không?",
    give: "Vậy ban ngày con mở cửa, con chỉ đóng lúc học với lúc ngủ.",
    trial: "Mình thử một tuần thôi, rồi mình nói lại.",
    worries: [
      { worry: "cửa đóng im ru, con có chuyện gì cũng không ai hay.", hint: "Nghe hứa có chuyện sẽ nói ra thì bớt lo.", first: "Không. Nhà mình có ai lạ đâu mà gõ.", about: "con có chuyện mà không nói",
        missed: "{Ai} lo con có chuyện mà không nói. Cánh cửa thì đâu có kể giùm.", asked: "Hỏi rồi mới biết: {ai} đâu có tò mò cái phòng, {ai} lo người trong phòng.",
        aloud: "Cửa đóng im ru, {ai} đâu biết con ra sao trong đó.", guess: "{Ai} lo con có chuyện mà không nói phải không?", offer: "Có chuyện gì con ra nói {ai} nghe. Con chỉ xin gõ một tiếng thôi." },
      { worry: "con thức khuya bấm điện thoại mà không ai hay.", hint: "Nghe nói rõ mấy giờ ngủ thì dịu xuống.", first: "Không. Làm gì trong đó mà phải gõ?", about: "chuyện con thức khuya", best: "once",
        missed: "{Ai} lo con thức khuya. Mười một giờ đêm, cái khe cửa nó sáng lắm.", asked: "Hỏi rồi mới biết: {ai} canh cái đèn dưới khe cửa, đâu có canh cái cửa.",
        aloud: "Rồi khuya con thức bấm điện thoại, ai biết?", guess: "{Ai} lo con thức khuya phải không?", offer: "10 giờ con để điện thoại ngoài phòng khách. Còn cửa thì {ai} gõ giùm con." },
      { worry: "đang ôm đống đồ vô cất cho con, tay đâu mà gõ.", hint: "Người kia chịu tự cất đồ là hết cãi.", first: "Không. Tay đâu mà gõ.", about: "hai tay ôm đồ mà còn phải gõ",
        missed: "{Ai} vô là để cất đồ. Đống đồ đó của ai thì nãy giờ chưa ai nhận.", asked: "Hỏi rồi mới biết: {ai} vô phòng là tại đống đồ của con.",
        aloud: "{Ai} ôm đồ của con vô cất, tay đâu mà gõ?", guess: "{Ai} vô là để cất đồ cho con phải không?", offer: "Đồ của con thì con tự cất. Còn không thì {ai} kêu con ra lấy." },
      { worry: "con lớn rồi, từ từ xa {ai}.", hint: "Nghe một câu thương là hết cãi.", first: "Không. Hồi nhỏ có gõ đâu.", about: "con lớn rồi xa nhà mình",
        missed: "{Ai} sợ con lớn rồi xa. Cái cửa là chuyện nhỏ nhất trong đó.", asked: "Hỏi rồi mới biết: {ai} nhớ hồi con còn chạy ra mở cửa.",
        aloud: "Hồi nhỏ con có đóng cửa với {ai} đâu.", guess: "{Ai} sợ con xa {ai} phải không?", offer: "Con đóng cửa chứ đâu có trốn {ai}. Lát con ra ăn cơm chung.", eased: "Ừ. Bữa nay có canh chua đó." },
      { worry: "gõ hoài mà con đeo tai nghe, đâu có nghe.", hint: "Nghe có cách gõ là con ra liền thì chịu.", first: "Không. Kêu còn không nghe, gõ ai nghe.", about: "gõ hoài mà không ai nghe", best: "later",
        missed: "{Ai} sợ gõ hoài không ai nghe. Cái tai nghe thì đang đeo trên cổ ai kia.", asked: "Hỏi rồi mới biết: thủ phạm là cái tai nghe.",
        aloud: "Kêu ăn cơm bốn lần con còn không nghe, gõ sao nghe?", guess: "{Ai} sợ gõ mà con không nghe phải không?", offer: "Con đeo một bên tai thôi. {Ai} gõ hai tiếng là con ra." }
    ]
  }
};

// What B can tap. The words of two of them belong to the request.
export const taps = talk => [
  { id: "asked", words: "Có hỏi {ai} lo gì" },
  { id: "clear", words: talk.clearTap },
  { id: "gave", words: "Có chịu nhường một chút" },
  { id: "compared", words: talk.compareTap },
  { id: "begged", words: "Năn nỉ quá 3 lần" },
  { id: "promised", words: "“Con hứa mà!” (hứa gì thì không nói)" }
];

export const DECISIONS = [
  { id: "yes", words: "Được", after: "{Ai} gật đầu rồi. Hứa gì thì nhớ nấy." },
  { id: "once", words: "Thử một lần", after: "Một lần thôi, rồi ngồi nói lại." },
  { id: "later", words: "Chưa được", after: "Nói khéo cỡ nào cũng có lúc chưa được. Lát vẫn ăn cơm chung." }
];

// Which worry comes next: not one this phone has just shown, until all five were on the table, and never the same one twice in a row.
export function nextWorry(count, shown, random = Math.random) {
  const left = [...Array(count).keys()].filter(index => shown.length % count === 0 ? index !== shown.at(-1) : !shown.slice(-(shown.length % count)).includes(index));
  return left[Math.min(left.length - 1, Math.floor(random() * left.length))];
}

// The one dry line of the reveal. heard is a Set of tap ids; "silent" only happens alone.
export function reveal(worry, heard) {
  const lo = "{Ai} lo " + worry.about + ". ";
  if (heard.has("silent")) return "Nói tới đó rồi im re. {Ai} đâu có đọc được bụng mình.";
  if (heard.has("asked")) return worry.asked;
  if (heard.has("compared")) return lo + "Nhà người ta thì đâu có lo giùm chuyện đó.";
  if (heard.has("begged")) return lo + "Năn nỉ tới lần thứ tư, chuyện đó vẫn còn y nguyên.";
  if (heard.has("promised")) return lo + "Con hứa rồi, mà chưa ai biết hứa cái gì.";
  if (heard.has("clear") && worry.clear) return lo + "Nói rõ từ đầu, nên {ai} cũng bớt lo được một khúc.";
  if (heard.has("clear")) return lo + "Nói rõ lắm rồi, còn thiếu đúng một câu hỏi {ai} lo gì.";
  if (heard.has("gave")) return lo + "Nhường rồi, mà không biết có nhường trúng chỗ đó không.";
  return worry.missed;
}
export const tonight = worry => worry.guess + " " + worry.offer;

// ---- Alone: three turns against a paper adult ----
export const TURNS = 3;
export const newTalk = () => ({ heard: new Set(), said: [] });

const SAYS = {
  ask: () => "Dạ. {Ai} lo nhất chỗ nào, nói con nghe với.",
  clear: talk => talk.clear, give: talk => talk.give, compare: talk => talk.compare, trial: talk => talk.trial,
  offer: (talk, worry) => worry.offer,
  beg: () => "Đi mà {ai}, đi mà, đi mà!",
  silent: () => "(Im re, đi vô phòng.)"
};
const HEARS = { ask: "asked", clear: "clear", give: "gave", compare: "compared", beg: "begged", silent: "silent" };
const EASED = ["Ừ. Vậy {ai} bớt lo được một khúc.", "Ờ. Có tính tới là được rồi.", "Ừ, nói vậy còn nghe được."];

// The three replies on offer now. One of them always moves the talk along, and none is marked as wrong.
export function replies(talk, worry, state) {
  const said = new Set(state.said), turn = state.said.length;
  const next = !said.has("ask") ? "ask" : ["offer", "clear", "give"].find(id => !said.has(id));
  const ids = [[next, "clear", "compare"], [next, "give", "beg"], [next, "trial", "silent"]][turn];
  const from = (talk.worries.indexOf(worry) + turn) % 3; // so the same kind of reply is not always on top
  return [...ids.slice(from), ...ids.slice(0, from)].map(id => ({ id, words: SAYS[id](talk, worry) }));
}
export function answer(talk, worry, state, id) {
  const known = state.said.includes("ask"), at = talk.worries.indexOf(worry);
  const words = {
    ask: worry.aloud,
    clear: known ? "Ừ, nói rõ vậy thì dễ nghe." : "Ừ, nói rõ vậy thì dễ nghe. Mà {ai} còn một chuyện chưa yên bụng.",
    give: known ? "Biết nhường là {ai} chịu nghe rồi đó." : "Biết nhường là {ai} chịu nghe rồi đó. Mà chưa trúng chỗ {ai} lo.",
    compare: talk.compared,
    beg: "{Ai} nghe rồi. Nghe từ lần đầu rồi.",
    offer: worry.eased || EASED[at % EASED.length],
    trial: "Thử hả? Để {ai} nghĩ coi.",
    silent: "Ủa, đang nói mà. Đi đâu đó?"
  }[id];
  const heard = new Set(state.heard);
  if (HEARS[id]) heard.add(HEARS[id]);
  return { words, state: { heard, said: [...state.said, id] } };
}
const WORTH = { ask: 1, clear: 1, give: 1, trial: 1, offer: 2 };
export function decide(worry, { said }) {
  if (said.includes("silent")) return "later";
  const moved = said.reduce((sum, id) => sum + (WORTH[id] || 0), 0);
  const far = moved >= 4 && !said.includes("trial") ? 2 : moved >= 3 || moved === 2 && said.includes("trial") ? 1 : 0;
  return ["later", "once", "yes"][Math.min(far, { later: 0, once: 1 }[worry.best] ?? 2)];
}
