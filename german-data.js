// Giáo trình Tiếng Đức: Menschen A1.1 (Hueber Verlag)
// Lộ trình chuẩn cho người Việt bắt đầu từ con số 0:
// - Lektion 0: Nhập môn (Bảng chữ cái & 12 Quy tắc phát âm vàng)
// - Modul 1: Lektion 1 (Hallo!), Lektion 2 (Beruf), Lektion 3 (Familie)
// - Dễ dàng mở rộng tiếp Modul 2–4 (Lektion 4–12)

window.GERMAN_COURSES = {
  menschen_a11: {
    id: "menschen_a11",
    name: "Menschen A1.1",
    subtitle: "Deutsch als Fremdsprache · Trình độ A1.1 (Nhập môn → Cơ bản)",
    roadmap: [
      { id: "0", title: "Lektion 0: Bảng chữ cái & Phát âm", status: "ready" },
      { id: "1", title: "Lektion 1: Hallo! Ich bin Nicole...", status: "ready" },
      { id: "2", title: "Lektion 2: Ich bin Journalistin", status: "ready" },
      { id: "3", title: "Lektion 3: Das ist meine Mutter", status: "ready" },
      { id: "4", title: "Lektion 4: Der Tisch ist schön! (Đồ nội thất & Giá cả)", status: "planned" },
      { id: "5", title: "Lektion 5: Was ist das? Das ist ein F (Đồ vật & Văn phòng)", status: "planned" },
      { id: "6", title: "Lektion 6: Ich brauche kein Büro (Công việc văn phòng)", status: "planned" },
      { id: "7", title: "Lektion 7: Du kannst wirklich toll...! (Sở thích & Khả năng)", status: "planned" },
      { id: "8", title: "Lektion 8: Kein Problem. Ich habe Zeit! (Giờ giấc & Hẹn hò)", status: "planned" },
      { id: "9", title: "Lektion 9: Ich möchte was essen, Onkel Otto (Đồ ăn & Thức uống)", status: "planned" },
      { id: "10", title: "Lektion 10: Ich steige jetzt in die U-Bahn ein (Giao thông)", status: "planned" },
      { id: "11", title: "Lektion 11: Was hast du heute gemacht? (Thì quá khứ Perfekt)", status: "planned" },
      { id: "12", title: "Lektion 12: Was ist denn hier passiert? (Lễ hội & Du lịch)", status: "planned" }
    ],
    lessons: {
      // =======================================================================
      // LEKTION 0: BẢNG CHỮ CÁI & PHÁT ÂM (NHẬP MÔN)
      // =======================================================================
      "0": {
        id: "0",
        module: "Nhập môn (Vorbereitung)",
        titleDe: "Das Alphabet & Aussprache",
        titleVi: "Bảng chữ cái & Quy tắc phát âm tiếng Đức",
        topic: "Nền tảng phát âm chuẩn từ con số 0",
        summary: "Nắm trọn 26 chữ cái cơ bản + 4 ký tự đặc biệt (Ä, Ö, Ü, ß) cùng 12 quy tắc ghép vần vàng giúp bạn nhìn chữ tiếng Đức là đọc chuẩn ngay!",
        isPronunciationLesson: true,
        alphabet: [
          { letter: "A a", sound: "a", word: "Apfel", meaning: "quả táo", speak: "A, wie Apfel" },
          { letter: "B b", sound: "bê", word: "Buch", meaning: "quyển sách", speak: "B, wie Buch" },
          { letter: "C c", sound: "xê", word: "Café", meaning: "quán cà phê", speak: "C, wie Café" },
          { letter: "D d", sound: "đê", word: "Danke", meaning: "cảm ơn", speak: "D, wie Danke" },
          { letter: "E e", sound: "ê", word: "Elefant", meaning: "con voi", speak: "E, wie Elefant" },
          { letter: "F f", sound: "ép", word: "Familie", meaning: "gia đình", speak: "F, wie Familie" },
          { letter: "G g", sound: "gê", word: "Guten Tag", meaning: "xin chào", speak: "G, wie Guten Tag" },
          { letter: "H h", sound: "ha", word: "Haus", meaning: "ngôi nhà", speak: "H, wie Haus" },
          { letter: "I i", sound: "i", word: "Ich", meaning: "tôi", speak: "I, wie Ich" },
          { letter: "J j", sound: "yót", word: "Ja", meaning: "vâng, có", speak: "J, wie Ja" },
          { letter: "K k", sound: "ka", word: "Kaffee", meaning: "cà phê", speak: "K, wie Kaffee" },
          { letter: "L l", sound: "en-lờ", word: "Lampe", meaning: "cái đèn", speak: "L, wie Lampe" },
          { letter: "M m", sound: "em", word: "Mutter", meaning: "mẹ", speak: "M, wie Mutter" },
          { letter: "N n", sound: "en", word: "Name", meaning: "tên", speak: "N, wie Name" },
          { letter: "O o", sound: "ô", word: "Oma", meaning: "bà", speak: "O, wie Oma" },
          { letter: "P p", sound: "pê", word: "Pause", meaning: "giờ nghỉ", speak: "P, wie Pause" },
          { letter: "Q q", sound: "ku", word: "Quelle", meaning: "nguồn suối", speak: "Q, wie Quelle" },
          { letter: "R r", sound: "e-rờ", word: "Reise", meaning: "chuyến đi", speak: "R, wie Reise" },
          { letter: "S s", sound: "ét", word: "Sonne", meaning: "mặt trời", speak: "S, wie Sonne" },
          { letter: "T t", sound: "tê", word: "Tisch", meaning: "cái bàn", speak: "T, wie Tisch" },
          { letter: "U u", sound: "u", word: "Uhr", meaning: "đồng hồ", speak: "U, wie Uhr" },
          { letter: "V v", sound: "phau", word: "Vater", meaning: "bố", speak: "V, wie Vater" },
          { letter: "W w", sound: "vê", word: "Wasser", meaning: "nước", speak: "W, wie Wasser" },
          { letter: "X x", sound: "ích", word: "Taxi", meaning: "xe taxi", speak: "X, wie Taxi" },
          { letter: "Y y", sound: "úp-xi-lon", word: "Yoga", meaning: "yoga", speak: "Y, wie Yoga" },
          { letter: "Z z", sound: "txét", word: "Zug", meaning: "tàu hỏa", speak: "Z, wie Zug" },
          { letter: "Ä ä", sound: "e (mở)", word: "Äpfel", meaning: "những quả táo", speak: "Ä, wie Äpfel", special: true },
          { letter: "Ö ö", sound: "ơ (tròn môi)", word: "Österreich", meaning: "nước Áo", speak: "Ö, wie Österreich", special: true },
          { letter: "Ü ü", sound: "uy (tròn môi)", word: "Übung", meaning: "bài tập", speak: "Ü, wie Übung", special: true },
          { letter: "ß", sound: "ét-txét (ss)", word: "Straße", meaning: "con đường", speak: "Eszett, wie Straße", special: true }
        ],
        pronunciationRules: [
          { pattern: "ei / ai", pron: "đọc là /ai/", tip: "Rất hay nhầm với 'ie'! Mẹo nhớ: đọc theo chữ cái ĐỨNG SAU (e-I → ai).", examples: ["eins (1)", "heißen (tên là)", "mein (của tôi)"] },
          { pattern: "ie", pron: "đọc là /i:/ (i dài)", tip: "Ngược với 'ei': chữ 'e' làm dài âm 'i' → đọc như 'i' kéo dài.", examples: ["wie (như thế nào)", "Sie (Ngài/bạn)", "Familie (gia đình)"] },
          { pattern: "eu / äu", pron: "đọc là /oi/", tip: "Cả 'eu' và 'äu' đều đọc gọn là /oi/.", examples: ["Deutschland (Đức)", "Euro (Euro)", "neun (9)", "Häuser (những ngôi nhà)"] },
          { pattern: "sch", pron: "đọc là /sh/ (tròn môi)", tip: "Chu môi phát âm giống chữ 'sh' trong tiếng Anh 'she'.", examples: ["Schule (trường học)", "schön (đẹp)", "Tisch (cái bàn)"] },
          { pattern: "sp / st (đầu từ)", pron: "đọc là /shp/ · /sht/", tip: "Khi sp/st đứng ĐẦU âm tiết, chữ 's' đọc thành 'sh'!", examples: ["sprechen (nói)", "Sport (thể thao)", "Stadt (thành phố)", "Student (sinh viên)"] },
          { pattern: "ch (sau a, o, u, au)", pron: "đọc khàn cuống họng /x/", tip: "Gọi là 'Ach-Laut': đẩy hơi nhẹ từ cuống họng (giống âm 'kh' nhẹ).", examples: ["machen (làm)", "auch (cũng)", "Buch (sách)", "Nacht (đêm)"] },
          { pattern: "ch (sau e, i, ä, ö, ü)", pron: "đọc mềm nhẹ /ç/", tip: "Gọi là 'Ich-Laut': đầu lưỡi chạm răng dưới, đẩy luồng hơi nhẹ (gần giống 'h/sh' mềm).", examples: ["ich (tôi)", "nicht (không)", "sprechen (nói)", "Milch (sữa)"] },
          { pattern: "z / tz", pron: "đọc là /ts/", tip: "KHÔNG đọc là 'dờ' như tiếng Anh! Luôn bật gọn /ts/.", examples: ["zwei (2)", "zehn (10)", "Zimmer (phòng)", "Arzt (bác sĩ)"] },
          { pattern: "v", pron: "thường đọc là /f/", tip: "Trong từ thuần Đức, 'v' đọc là /f/ (trừ từ mượn như Vase, Universität đọc /v/).", examples: ["Vater (bố)", "vier (4)", "viel (nhiều)", "vorstellen (giới thiệu)"] },
          { pattern: "w", pron: "đọc là /v/", tip: "Chữ 'w' trong tiếng Đức luôn đọc gọn là /v/ (giống chữ V tiếng Việt).", examples: ["wo (ở đâu)", "wer (ai)", "wohnen (sống)", "Wasser (nước)"] },
          { pattern: "j", pron: "đọc là /y/ (như 'd/y' mềm)", tip: "KHÔNG đọc là 'chờ/giờ'! Đọc nhẹ như 'y' trong 'yes'.", examples: ["ja (vâng)", "Jahr (năm)", "Journalist (nhà báo)", "jung (trẻ)"] },
          { pattern: "s (đầu từ trước nguyên âm)", pron: "đọc rung nhẹ /z/", tip: "Chữ 's' đứng trước nguyên âm đọc như /z/ (giống 'zoo'). Còn 'ss' hoặc 'ß' đọc /s/ xì.", examples: ["sein (là)", "sieben (7)", "Sonne (mặt trời)", "Straße (đường)"] }
        ],
        grammar: [
          {
            id: "g0_1",
            title: "3 Nguyên tắc Vàng cho người mới học tiếng Đức",
            level: "Nhập môn A1",
            meaning: "Nắm chắc 3 quy tắc này trước khi vào Bài 1 sẽ giúp bạn học nhanh gấp đôi!",
            formula: "1) Danh từ LUÔN viết hoa | 2) Danh từ luôn đi kèm giống der/die/das | 3) Động từ ở vị trí số 2",
            explanation: "• **Quy tắc 1 (Viết hoa Danh từ):** Mọi danh từ trong tiếng Đức dù đứng giữa câu đều PHẢI viết hoa chữ cái đầu (ví dụ: *Ich lerne **Deutsch** in **Berlin**.*).\n• **Quy tắc 2 (Học từ kèm giống):** Đừng bao giờ chỉ học *Tisch* (cái bàn), hãy học luôn **der Tisch** (xanh dương = giống đực), **die Lampe** (đỏ = giống cái), **das Buch** (xanh lá = giống trung).\n• **Quy tắc 3 (Vị trí động từ):** Trong câu kể thông thường, động từ đã chia **luôn đứng ở vị trí số 2** (*Ich **heiße** Minh. / Heute **lerne** ich Deutsch.*).",
            examples: [
              { de: "Ich lerne Deutsch.", vi: "Tôi học tiếng Đức. (Deutsch là danh từ nên viết hoa; động từ 'lerne' ở vị trí số 2)" },
              { de: "Der Kaffee ist heiß.", vi: "Cà phê nóng. (der = giống đực)" },
              { de: "Das Buch ist sehr gut.", vi: "Quyển sách rất hay. (das = giống trung)" }
            ],
            exercises: [
              { prompt: "Trong tiếng Đức, tổ hợp chữ 'ei' (trong 'mein', 'eins') đọc là gì?", answer: "ai", hint: "Đọc theo chữ cái đứng sau: e-I → ai" },
              { prompt: "Trong tiếng Đức, chữ 'w' (trong 'wo', 'wohnen') đọc giống âm nào trong tiếng Việt?", answer: "v", hint: "wo đọc là 'vô', wohnen đọc là 'vô-nền'" },
              { prompt: "Trong tiếng Đức, chữ 'z' (trong 'zwei', 'zehn') đọc là gì?", answer: "ts", hint: "Bật hơi t + s gọn: 'tsvai', 'tsên'" }
            ]
          }
        ],
        vocabulary: [
          {
            category: "👋 Những câu giao tiếp sinh tồn đầu tiên (Erste Wörter)",
            words: [
              { article: "", de: "Hallo!", plural: "", vi: "Xin chào! (thân mật)", en: "Hello!", pron: "[ha-lô]", note: "Dùng với bạn bè, người ngang hàng hoặc không gian thoải mái.", examples: [{ de: "Hallo! Ich bin Minh.", vi: "Xin chào! Mình là Minh." }, { de: "Hallo Anna, wie geht's?", vi: "Chào Anna, cậu khỏe không?" }] },
              { article: "", de: "Guten Morgen!", plural: "", vi: "Chào buổi sáng!", en: "Good morning!", pron: "[gu-tần mo-gần]", note: "Dùng từ sáng sớm đến khoảng 10–11h trưa.", examples: [{ de: "Guten Morgen, Frau Müller!", vi: "Chào buổi sáng, cô Müller!" }, { de: "Guten Morgen zusammen!", vi: "Chào buổi sáng cả nhà / mọi người!" }] },
              { article: "", de: "Guten Tag!", plural: "", vi: "Xin chào! (ban ngày, lịch sự)", en: "Good day / Hello!", pron: "[gu-tần tác]", note: "Lời chào lịch sự phổ biến nhất từ khoảng 11h đến 18h.", examples: [{ de: "Guten Tag, mein Name ist Lan.", vi: "Xin chào, tên tôi là Lan." }, { de: "Guten Tag! Kann ich Ihnen helfen?", vi: "Xin chào! Tôi có thể giúp gì cho Ngài?" }] },
              { article: "", de: "Guten Abend!", plural: "", vi: "Chào buổi tối!", en: "Good evening!", pron: "[gu-tần a-bềnt]", note: "Dùng từ khoảng 18h trở đi. (Chúc ngủ ngon là 'Gute Nacht!').", examples: [{ de: "Guten Abend, Herr Weber!", vi: "Chào buổi tối, ông Weber!" }, { de: "Guten Abend und herzlich willkommen!", vi: "Chào buổi tối và nhiệt liệt chào mừng!" }] },
              { article: "", de: "Danke / Vielen Dank", plural: "", vi: "Cảm ơn / Cảm ơn rất nhiều", en: "Thank you / Thanks a lot", pron: "[đăng-kờ]", note: "Đáp lại lời cảm ơn dùng 'Bitte' hoặc 'Gern geschehen'.", examples: [{ de: "Danke schön!", vi: "Cảm ơn rất nhiều!" }, { de: "Vielen Dank für Ihre Hilfe.", vi: "Cảm ơn rất nhiều vì sự giúp đỡ của Ngài." }] },
              { article: "", de: "Bitte", plural: "", vi: "Làm ơn / Không có gì / Mời bạn", en: "Please / You're welcome", pron: "[bít-tờ]", note: "Từ đa năng nhất tiếng Đức: nhờ vả, đáp lại 'Danke', hoặc mời ai đó.", examples: [{ de: "Einen Kaffee, bitte.", vi: "Cho tôi một ly cà phê, làm ơn." }, { de: "Danke! – Bitte sehr!", vi: "Cảm ơn! – Không có gì đâu ạ!" }] },
              { article: "", de: "Entschuldigung", plural: "", vi: "Xin lỗi (làm phiền / lỡ đụng)", en: "Excuse me / Sorry", pron: "[ent-sun-đi-gung]", note: "Dùng cực nhiều khi muốn hỏi đường, gọi phục vụ hoặc xin lỗi nhẹ.", examples: [{ de: "Entschuldigung, wie heißen Sie?", vi: "Xin lỗi, Ngài tên là gì ạ?" }, { de: "Entschuldigung, ich habe eine Frage.", vi: "Xin lỗi, tôi có một câu hỏi." }] },
              { article: "", de: "Tschüs! / Auf Wiedersehen!", plural: "", vi: "Tạm biệt! (thân mật / lịch sự)", en: "Bye! / Goodbye!", pron: "[chuy-x / aup vi-đơ-dê-ần]", note: "Tschüs dùng với bạn bè; Auf Wiedersehen dùng lịch sự; qua điện thoại dùng 'Auf Wiederhören!'.", examples: [{ de: "Tschüs, bis morgen!", vi: "Tạm biệt, hẹn gặp lại ngày mai nhé!" }, { de: "Auf Wiedersehen, Herr Schmidt!", vi: "Tạm biệt ông Schmidt!" }] },
              { article: "", de: "Ja / Nein", plural: "", vi: "Vâng, có / Không", en: "Yes / No", pron: "[ya / nain]", note: "Chú ý: 'j' đọc /y/, 'ei' đọc /ai/.", examples: [{ de: "Ja, das stimmt.", vi: "Đúng vậy, chính xác." }, { de: "Nein, danke.", vi: "Không, cảm ơn." }] },
              { article: "das", de: "Deutsch", plural: "", vi: "tiếng Đức", en: "German (language)", pron: "[đoit-sh]", note: "eu đọc /oi/, tsch đọc /ch/ bật mạnh. Deutschland = Nước Đức.", examples: [{ de: "Ich lerne Deutsch.", vi: "Tôi đang học tiếng Đức." }, { de: "Deutsch macht Spaß!", vi: "Học tiếng Đức thật thú vị!" }] }
            ]
          }
        ],
        dialogues: [
          {
            title: "Hội thoại nhập môn: Chào hỏi & Đánh vần tên (Buchstabieren)",
            context: "Luyện nghe tốc độ chậm các quy tắc phát âm ei, ie, sch, w, z.",
            lines: [
              { speaker: "Lehrerin", de: "Guten Tag! Herzlich willkommen im Deutschkurs.", vi: "Xin chào! Nhiệt liệt chào mừng đến với lớp học tiếng Đức." },
              { speaker: "Minh", de: "Guten Tag! Ich heiße Minh. Ich komme aus Vietnam.", vi: "Xin chào! Em tên là Minh. Em đến từ Việt Nam." },
              { speaker: "Lehrerin", de: "Wie bitte? Können Sie Ihren Namen buchstabieren?", vi: "Xin lỗi (nghe chưa rõ)? Anh có thể đánh vần tên mình không?" },
              { speaker: "Minh", de: "Ja, gern: M – I – N – H.", vi: "Vâng, sẵn lòng ạ: M – I – N – H." },
              { speaker: "Lehrerin", de: "Danke schön, Minh!", vi: "Cảm ơn Minh nhé!" }
            ],
            questions: [
              { q: "Câu 'Können Sie Ihren Namen buchstabieren?' có nghĩa là gì?", options: ["Bạn đến từ đâu?", "Bạn có thể đánh vần tên mình không?", "Bạn bao nhiêu tuổi?", "Bạn khỏe không?"], correct: 1, explanation: "'buchstabieren' nghĩa là đánh vần từng chữ cái — kỹ năng cực quan trọng trong Bài 0 & thi nói Goethe A1!" }
            ]
          }
        ],
        speaking: [
          { situation: "Khi muốn nghe lại vì người Đức nói nhanh", de: "Wie bitte? Noch einmal, bitte.", vi: "Xin lỗi (tôi chưa nghe rõ)? Làm ơn nhắc lại một lần nữa." },
          { situation: "Khi muốn nhờ nói chậm hơn", de: "Sprechen Sie bitte etwas langsamer.", vi: "Xin Ngài vui lòng nói chậm hơn một chút." },
          { situation: "Khi muốn hỏi nghĩa một từ", de: "Was bedeutet das auf Deutsch?", vi: "Cái này trong tiếng Đức nghĩa là gì?" }
        ],
        reading: {
          title: "Erste Schritte auf Deutsch (Những bước đầu tiên với tiếng Đức)",
          textDe: "Hallo! Ich lerne jetzt Deutsch. Am Anfang ist das Alphabet sehr wichtig. Im Deutschen gibt es 26 normale Buchstaben und vier besondere Zeichen: Ä, Ö, Ü und ß. Alle Nomen schreibt man groß, zum Beispiel: Name, Buch, Haus und Deutschland. Mit ein bisschen Übung ist die Aussprache ganz einfach!",
          textVi: "Xin chào! Bây giờ tôi đang học tiếng Đức. Lúc mới bắt đầu thì bảng chữ cái rất quan trọng. Trong tiếng Đức có 26 chữ cái thông thường và 4 ký tự đặc biệt: Ä, Ö, Ü và ß. Tất cả danh từ đều được viết hoa, ví dụ: Name (tên), Buch (sách), Haus (nhà) và Deutschland (nước Đức). Chỉ cần luyện tập một chút thì phát âm sẽ rất đơn giản thôi!",
          questions: [
            { q: "Trong tiếng Đức có bao nhiêu ký tự đặc biệt ngoài 26 chữ cái Latin cơ bản?", options: ["2 ký tự", "3 ký tự", "4 ký tự (Ä, Ö, Ü, ß)", "5 ký tự"], correct: 2, explanation: "Đoạn văn nêu rõ: 'vier besondere Zeichen: Ä, Ö, Ü und ß'." },
            { q: "Loại từ nào trong tiếng Đức luôn phải viết hoa chữ cái đầu?", options: ["Động từ (Verben)", "Tất cả Danh từ (Alle Nomen)", "Tính từ (Adjektive)", "Chỉ tên người"], correct: 1, explanation: "'Alle Nomen schreibt man groß' = Mọi danh từ đều viết hoa." }
          ]
        },
        writing: {
          title: "Luyện tập gõ ký tự đặc biệt tiếng Đức (ä, ö, ü, ß)",
          prompt: "Dùng thanh nút ký tự đặc biệt bên dưới để tập viết 3 câu giới thiệu đầu tiên của riêng bạn:",
          modelDe: "Hallo! Mein Name ist Minh.\nIch komme aus Vietnam und lerne Deutsch.\nTschüs und bis bald!",
          modelVi: "Xin chào! Tên tôi là Minh.\nTôi đến từ Việt Nam và đang học tiếng Đức.\nTạm biệt và hẹn sớm gặp lại!",
          fillExercises: [
            { prompt: "Chào buổi sáng: Guten ( ______ )!", accepted: ["Morgen"], hint: "Buổi sáng là Morgen (nhớ viết hoa danh từ!)" },
            { prompt: "Tạm biệt (lịch sự): Auf ( ____________ )!", accepted: ["Wiedersehen"], hint: "Wiedersehen (viết hoa W)" },
            { prompt: "Con đường (dùng ký tự ß): die ( ______ )", accepted: ["Straße"], hint: "S-t-r-a-ß-e" }
          ]
        }
      },

      // =======================================================================
      // LEKTION 1: HALLO! ICH BIN NICOLE... (MENSCHEN A1.1 - MODUL 1)
      // =======================================================================
      "1": {
        id: "1",
        module: "Modul 1 · Lektion 1",
        titleDe: "Hallo! Ich bin Nicole...",
        titleVi: "Xin chào! Tôi là Nicole...",
        topic: "Chào hỏi, Tự giới thiệu, Hỏi tên, Quê quán & Sức khỏe",
        summary: "Bài 1 chính thức của giáo trình Menschen A1.1: Cách phân biệt xưng hô thân mật (du) & lịch sự (Sie), chia động từ thì hiện tại (heißen, kommen, sein), đặt câu hỏi với từ để hỏi (W-Fragen).",
        grammar: [
          {
            id: "g1_1",
            title: "1. Chia động từ thì hiện tại (Präsens): kommen, heißen, sein",
            level: "Menschen A1.1 · Lektion 1",
            meaning: "Động từ tiếng Đức thay đổi đuôi theo từng chủ ngữ (ngôi). Cần thuộc nằm lòng quy tắc đuôi -e, -st, -t, -en!",
            formula: "ich + -e | du + -st | er/sie/es + -t | wir/sie/Sie + -en | ihr + -t",
            table: {
              headers: ["Chủ ngữ (Ngôi)", "kommen (đến từ)", "heißen (tên là) *", "sein (là) ⚡ Bất quy tắc"],
              rows: [
                ["ich (tôi)", "komme", "heiße", "bin"],
                ["du (bạn - thân mật)", "kommst", "heißt (bỏ s!)", "bist"],
                ["er / sie / es (anh ấy / cô ấy / nó)", "kommt", "heißt", "ist"],
                ["wir (chúng tôi)", "kommen", "heißen", "sind"],
                ["ihr (các bạn - thân mật)", "kommt", "heißt", "seid"],
                ["sie (họ) / Sie (Ngài - lịch sự)", "kommen", "heißen", "sind"]
              ]
            },
            explanation: "• **Lưu ý 1 (`heißen`):** Thân động từ kết thúc bằng `-ß` (hoặc `-s, -z`) nên ở ngôi `du` chỉ thêm **`-t`** chứ không thêm `-st` → `du heißt` (KHÔNG viết `heißst` ❌).\n• **Lưu ý 2 (`sein`):** Động từ quan trọng nhất tiếng Đức, hoàn toàn bất quy tắc (`ich bin, du bist, er/sie/es ist, wir/Sie sind`), bắt buộc học thuộc lòng!\n• **Lưu ý 3 (`du` vs `Sie`):** `du` dùng cho bạn bè, trẻ em, người thân; `Sie` (luôn viết hoa chữ **S** dù ở giữa câu!) dùng cho người lạ, giáo viên, sếp, đồng nghiệp lớn tuổi.",
            examples: [
              { de: "Hallo! Ich bin Nicole. Und wie heißt du?", vi: "Chào! Mình là Nicole. Còn bạn tên là gì?" },
              { de: "Guten Tag! Ich heiße Paco. Ich komme aus Mexiko.", vi: "Xin chào! Tôi tên là Paco. Tôi đến từ Mexico." },
              { de: "Woher kommen Sie, Frau Wagner? – Ich komme aus Österreich.", vi: "Cô Wagner đến từ đâu ạ? – Tôi đến từ Áo." }
            ],
            exercises: [
              { prompt: "Chia động từ 'kommen': Woher ( ______ ) du?", answer: "kommst", hint: "du + -st" },
              { prompt: "Chia động từ 'heißen': Wie ( ______ ) du?", answer: "heißt", hint: "Thân kết thúc bằng ß nên ngôi du chỉ thêm -t!" },
              { prompt: "Chia động từ 'sein': Ich ( ______ ) aus Vietnam.", answer: "bin", hint: "Ngôi ich của sein là bin" },
              { prompt: "Chia động từ 'sein': Wer ( ______ ) das?", answer: "ist", hint: "das chia như ngôi thứ 3 số ít (es)" }
            ]
          },
          {
            id: "g1_2",
            title: "2. Câu hỏi với từ để hỏi (W-Fragen) & Vị trí động từ số 2",
            level: "Menschen A1.1 · Lektion 1",
            meaning: "Các từ để hỏi trong tiếng Đức đều bắt đầu bằng chữ W (Wer, Wie, Woher, Wo, Was). Động từ chia LUÔN đứng ở vị trí số 2!",
            formula: "[1. Từ để hỏi W-] + [2. Động từ đã chia] + [3. Chủ ngữ / Thành phần khác] ?",
            table: {
              headers: ["Từ để hỏi", "Nghĩa", "Ví dụ chuẩn Menschen A1.1"],
              rows: [
                ["Wie?", "Như thế nào? (hỏi tên, sức khỏe)", "Wie heißen Sie? / Wie geht es Ihnen?"],
                ["Woher?", "Từ đâu đến? (đi với kommen aus)", "Woher kommen Sie? – Aus Deutschland."],
                ["Wer?", "Ai? (hỏi người)", "Wer ist das? – Das ist Frau Wachter."],
                ["Wo?", "Ở đâu? (chỉ vị trí đứng yên)", "Wo wohnen Sie? – In Berlin."]
              ]
            },
            explanation: "• Trong cả **Câu trần thuật (Aussagesatz)** lẫn **Câu hỏi W-Frage**, động từ chia luôn giữ cứng **Vị trí số 2**!\n  - Câu hỏi: `Woher` (1) `kommst` (2) `du` (3)?\n  - Trả lời: `Ich` (1) `komme` (2) `aus Vietnam` (3).\n• Đừng nhầm **`Woher`** (từ đâu → trả lời `aus + Tên nước`) với **`Wo`** (ở đâu → trả lời `in + Thành phố`).",
            examples: [
              { de: "Wie geht es dir? – Danke, gut! Und dir?", vi: "Cậu khỏe không? – Cảm ơn, mình khỏe! Còn cậu?" },
              { de: "Wie geht es Ihnen? – Sehr gut, danke. Und Ihnen?", vi: "Ngài có khỏe không ạ? – Rất khỏe, cảm ơn. Còn Ngài?" },
              { de: "Wer ist das? – Das ist mein Freund Paco.", vi: "Kia là ai vậy? – Đó là bạn tôi, Paco." }
            ],
            exercises: [
              { prompt: "Điền từ để hỏi: ( ______ ) kommen Sie? – Ich komme aus der Schweiz.", answer: "Woher", hint: "Hỏi 'từ đâu' đi với kommen aus" },
              { prompt: "Điền từ để hỏi: ( ______ ) heißt du? – Ich heiße Minh.", answer: "Wie", hint: "Hỏi tên dùng Wie" },
              { prompt: "Điền từ để hỏi: ( ______ ) ist das? – Das ist Nicole.", answer: "Wer", hint: "Hỏi người ('Ai')" }
            ]
          }
        ],
        vocabulary: [
          {
            category: "🗣️ Động từ & Cụm câu giao tiếp (Lektion 1)",
            words: [
              { article: "", de: "heißen", plural: "", vi: "tên là, được gọi là", en: "to be called", pron: "[hai-xần]", note: "ich heiße, du heißt, er/sie heißt, Sie heißen.", examples: [{ de: "Ich heiße Nicole Schneider.", vi: "Tôi tên là Nicole Schneider." }, { de: "Wie heißen Sie?", vi: "Ngài tên là gì ạ?" }] },
              { article: "", de: "kommen (aus)", plural: "", vi: "đến (từ)", en: "to come (from)", pron: "[kom-mần]", note: "Luôn đi kèm giới từ 'aus' khi nói quê quán: kommen aus Vietnam.", examples: [{ de: "Ich komme aus Vietnam.", vi: "Tôi đến từ Việt Nam." }, { de: "Woher kommst du?", vi: "Bạn đến từ đâu?" }] },
              { article: "", de: "sein", plural: "", vi: "thì, là, ở", en: "to be", pron: "[dain]", note: "Bất quy tắc: ich bin, du bist, er/sie/es ist, wir/Sie sind, ihr seid.", examples: [{ de: "Ich bin neu hier.", vi: "Tôi là người mới ở đây." }, { de: "Das ist mein Freund Paco.", vi: "Đây là bạn tôi, Paco." }] },
              { article: "", de: "buchstabieren", plural: "", vi: "đánh vần", en: "to spell", pron: "[buốc-s-ta-bi-rần]", note: "Động từ có đuôi -ieren đều nhấn trọng âm vào vần '-ie-'.", examples: [{ de: "Buchstabieren Sie bitte Ihren Namen.", vi: "Xin Ngài hãy đánh vần tên của mình." }, { de: "Wie schreibt man das? Kannst du es buchstabieren?", vi: "Từ đó viết thế nào? Cậu đánh vần được không?" }] },
              { article: "", de: "Wie geht es dir? / Ihnen?", plural: "", vi: "Bạn / Ngài có khỏe không?", en: "How are you?", pron: "[vi gết ét đia / i-nần]", note: "Rút gọn thân mật: 'Wie geht's?'. Trả lời: Sehr gut / Gut / Es geht / Nicht so gut.", examples: [{ de: "Hallo Paco, wie geht es dir?", vi: "Chào Paco, cậu có khỏe không?" }, { de: "Danke, es geht mir sehr gut. Und Ihnen?", vi: "Cảm ơn, tôi rất khỏe. Còn Ngài?" }] },
              { article: "", de: "Es geht / Nicht so gut", plural: "", vi: "Cũng tạm ổn / Không tốt lắm", en: "So-so / Not so good", pron: "[ét gết]", note: "Mức độ sức khỏe từ tốt → xấu: Super > Sehr gut > Gut > Es geht > Nicht so gut.", examples: [{ de: "Wie geht's? – Ach, es geht.", vi: "Khỏe không? – À, cũng tạm ổn thôi." }, { de: "Mir geht es heute nicht so gut.", vi: "Hôm nay tôi thấy không khỏe lắm." }] },
              { article: "", de: "auch", plural: "", vi: "cũng", en: "also, too", pron: "[aokh]", note: "'ch' sau 'au' đọc âm khàn cuống họng.", examples: [{ de: "Ich komme auch aus Vietnam.", vi: "Tôi cũng đến từ Việt Nam." }, { de: "Das ist auch mein Lehrer.", vi: "Đó cũng là thầy giáo của tôi." }] },
              { article: "", de: "mein / meine", plural: "", vi: "của tôi", en: "my", pron: "[main / mai-nờ]", note: "mein + der/das (đực, trung) | meine + die (cái, số nhiều).", examples: [{ de: "Mein Name ist Lan.", vi: "Tên của tôi là Lan." }, { de: "Meine Adresse ist in Hanoi.", vi: "Địa chỉ của tôi ở Hà Nội." }] }
            ]
          },
          {
            category: "📇 Danh từ thông tin cá nhân & Quốc gia (Có màu giống Artikel)",
            words: [
              { article: "der", de: "Name", plural: "die Namen", vi: "tên", en: "name", pron: "[na-mờ]", note: "der Vorname (tên riêng), der Familienname / Nachname (họ).", examples: [{ de: "Mein Name ist Paco Rodriguez.", vi: "Tên tôi là Paco Rodriguez." }, { de: "Wie ist Ihr Familienname?", vi: "Họ của Ngài là gì ạ?" }] },
              { article: "der", de: "Vorname", plural: "die Vornamen", vi: "tên gọi (tên riêng)", en: "first name", pron: "[pho-na-mờ]", note: "vor (trước) + Name (tên) → tên viết trước theo kiểu phương Tây.", examples: [{ de: "Mein Vorname ist Nicole.", vi: "Tên riêng của tôi là Nicole." }, { de: "Schreiben Sie bitte Ihren Vornamen hier.", vi: "Vui lòng viết tên riêng của Ngài ở đây." }] },
              { article: "der", de: "Nachname", plural: "die Nachnamen", vi: "họ (tên gia đình)", en: "last name, surname", pron: "[nác-na-mờ]", note: "Đồng nghĩa với 'der Familienname'.", examples: [{ de: "Mein Nachname ist Nguyen.", vi: "Họ của tôi là Nguyễn." }, { de: "Entschuldigung, wie ist Ihr Nachname?", vi: "Xin lỗi, họ của Ngài là gì ạ?" }] },
              { article: "der", de: "Herr", plural: "die Herren", vi: "ông, ngài, anh (xưng hô lịch sự)", en: "Mr., gentleman", pron: "[he-rờ]", note: "Luôn đi kèm Họ: Herr Schmidt, Herr Nguyen.", examples: [{ de: "Guten Tag, Herr Weber!", vi: "Xin chào ông Weber!" }, { de: "Das ist Herr Müller.", vi: "Đây là ông Müller." }] },
              { article: "die", de: "Frau", plural: "die Frauen", vi: "bà, cô, chị, phụ nữ", en: "Ms., Mrs., woman", pron: "[phrao]", note: "Dùng cho mọi phụ nữ trưởng thành (bất kể đã kết hôn hay chưa): Frau Schneider.", examples: [{ de: "Guten Morgen, Frau Wagner!", vi: "Chào buổi sáng cô Wagner!" }, { de: "Frau Wachter kommt aus Österreich.", vi: "Cô Wachter đến từ Áo." }] },
              { article: "das", de: "Land", plural: "die Länder", vi: "đất nước, quốc gia", en: "country", pron: "[lan-t]", note: "Số nhiều đổi a → ä (Umlaut): die Länder. Các nước D-A-CH: Deutschland (Đức), Österreich (Áo), die Schweiz (Thụy Sĩ).", examples: [{ de: "Aus welchem Land kommen Sie?", vi: "Ngài đến từ đất nước nào ạ?" }, { de: "Deutschland, Österreich und die Schweiz sind deutschsprachige Länder.", vi: "Đức, Áo và Thụy Sĩ là các quốc gia nói tiếng Đức." }] },
              { article: "die", de: "Schweiz", plural: "", vi: "nước Thụy Sĩ", en: "Switzerland", pron: "[sh-vai-ts]", note: "⚡ Đặc biệt: 'die Schweiz' LUÔN có mạo từ! Đến từ Thụy Sĩ nói: 'Ich komme aus der Schweiz' (không nói aus Schweiz ❌).", examples: [{ de: "Nicole kommt aus der Schweiz.", vi: "Nicole đến từ Thụy Sĩ." }, { de: "In der Schweiz spricht man Deutsch, Französisch und Italienisch.", vi: "Ở Thụy Sĩ người ta nói tiếng Đức, tiếng Pháp và tiếng Ý." }] },
              { article: "der", de: "Freund", plural: "die Freunde", vi: "người bạn (nam) / bạn trai", en: "friend (m), boyfriend", pron: "[phroint]", note: "Nữ là 'die Freundin' (Pl. die Freundinnen).", examples: [{ de: "Das ist mein Freund Paco.", vi: "Đây là bạn của tôi, Paco." }, { de: "Wir sind gute Freunde.", vi: "Chúng tôi là những người bạn tốt." }] }
            ]
          }
        ],
        dialogues: [
          {
            title: "Dialog 1: Chào hỏi thân mật (Du-Form · Menschen A1.1)",
            context: "Nicole và Paco gặp nhau lần đầu trong ngày đầu đi học tiếng Đức.",
            lines: [
              { speaker: "Nicole", de: "Hallo! Ich bin Nicole. Und wer bist du?", vi: "Chào cậu! Mình là Nicole. Còn cậu là ai?" },
              { speaker: "Paco", de: "Hallo Nicole! Ich heiße Paco.", vi: "Chào Nicole! Mình tên là Paco." },
              { speaker: "Nicole", de: "Woher kommst du, Paco?", vi: "Cậu đến từ đâu vậy, Paco?" },
              { speaker: "Paco", de: "Ich komme aus Mexiko. Und du?", vi: "Mình đến từ Mexico. Còn cậu?" },
              { speaker: "Nicole", de: "Ich komme aus Österreich. Wie geht's dir?", vi: "Mình đến từ Áo. Cậu có khỏe không?" },
              { speaker: "Paco", de: "Sehr gut, danke! Und dir?", vi: "Rất khỏe, cảm ơn! Còn cậu?" },
              { speaker: "Nicole", de: "Auch gut, danke!", vi: "Mình cũng khỏe, cảm ơn!" }
            ],
            questions: [
              { q: "Paco đến từ quốc gia nào?", options: ["Österreich (Áo)", "Deutschland (Đức)", "Mexiko (Mexico)", "Die Schweiz (Thụy Sĩ)"], correct: 2, explanation: "Paco nói: 'Ich komme aus Mexiko.'" },
              { q: "Hai bạn dùng cách xưng hô nào với nhau?", options: ["Lịch sự (Sie)", "Thân mật (du)", "Số nhiều (ihr)", "Trang trọng (Herr/Frau)"], correct: 1, explanation: "Họ dùng 'Hallo', 'bist du', 'kommst du', 'dir' → xưng hô thân mật (du)." }
            ]
          },
          {
            title: "Dialog 2: Chào hỏi lịch sự (Sie-Form · Tại hội thảo)",
            context: "Ông Weber và cô Wachter chào hỏi lần đầu trong môi trường công sở.",
            lines: [
              { speaker: "Herr Weber", de: "Guten Tag! Mein Name ist Weber, Thomas Weber.", vi: "Xin chào! Tên tôi là Weber, Thomas Weber." },
              { speaker: "Frau Wachter", de: "Guten Tag, Herr Weber! Ich heiße Anna Wachter.", vi: "Xin chào ông Weber! Tôi tên là Anna Wachter." },
              { speaker: "Herr Weber", de: "Woher kommen Sie, Frau Wachter?", vi: "Cô Wachter đến từ đâu ạ?" },
              { speaker: "Frau Wachter", de: "Ich komme aus der Schweiz. Und Sie?", vi: "Tôi đến từ Thụy Sĩ. Còn ông ạ?" },
              { speaker: "Herr Weber", de: "Ich komme aus Deutschland, aus München.", vi: "Tôi đến từ Đức, từ thành phố Munich." },
              { speaker: "Frau Wachter", de: "Freut mich sehr, Herr Weber!", vi: "Rất hân hạnh được gặp ông, ông Weber!" }
            ],
            questions: [
              { q: "Tại sao cô Wachter nói 'aus der Schweiz' thay vì 'aus Schweiz'?", options: ["Vì tên thành phố phải có der", "Vì 'die Schweiz' là nước có mạo từ, sau 'aus' đổi thành 'aus der Schweiz'", "Vì cô ấy dùng ngôi Sie", "Vì đó là lỗi đánh máy"], correct: 1, explanation: "Thụy Sĩ (die Schweiz) thuộc nhóm ít quốc gia có mạo từ trong tiếng Đức → khi đi với 'aus' luôn nói 'aus der Schweiz'!" }
            ]
          }
        ],
        speaking: [
          { situation: "Tự giới thiệu tên (3 cách tự nhiên nhất)", de: "Ich bin Minh. / Ich heiße Minh. / Mein Name ist Minh Nguyen.", vi: "Tôi là Minh. / Tôi tên là Minh. / Tên tôi là Minh Nguyễn." },
          { situation: "Giới thiệu người khác với bạn mình", de: "Das ist Frau Wachter. Sie kommt aus der Schweiz.", vi: "Đây là cô Wachter. Cô ấy đến từ Thụy Sĩ." },
          { situation: "Bày tỏ niềm vui khi làm quen", de: "Freut mich! / Sehr erfreut!", vi: "Rất vui được gặp bạn! / Rất hân hạnh!" }
        ],
        reading: {
          title: "Neu im Deutschkurs (Bạn mới trong lớp tiếng Đức)",
          textDe: "Hallo! Mein Name ist Linh Tran. Ich komme aus Vietnam, aus Hanoi. Jetzt bin ich in Deutschland und lerne Deutsch in Berlin. Das ist mein Kursfreund Paco. Er kommt aus Mexiko. Und das ist Frau Müller. Sie ist unsere Lehrerin und kommt aus Österreich. Es geht uns allen sehr gut!",
          textVi: "Xin chào! Tên tôi là Linh Trần. Tôi đến từ Việt Nam, từ Hà Nội. Bây giờ tôi đang ở Đức và học tiếng Đức tại Berlin. Đây là bạn cùng lớp của tôi, Paco. Cậu ấy đến từ Mexico. Còn đây là cô Müller. Cô ấy là giáo viên của chúng tôi và đến từ Áo. Tất cả chúng tôi đều rất khỏe!",
          questions: [
            { q: "Linh đang học tiếng Đức ở thành phố nào?", options: ["Hanoi", "München", "Berlin", "Wien"], correct: 2, explanation: "Đoạn văn viết: 'Jetzt bin ich in Deutschland und lerne Deutsch in Berlin.'" },
            { q: "Cô giáo Frau Müller đến từ đâu?", options: ["Vietnam", "Mexiko", "Deutschland", "Österreich"], correct: 3, explanation: "'Sie ist unsere Lehrerin und kommt aus Österreich.' (Cô ấy đến từ nước Áo)." }
          ]
        },
        writing: {
          title: "Tự viết đoạn giới thiệu ngắn (Lektion 1)",
          prompt: "Hãy tập viết 3–4 câu giới thiệu bản thân (tên, quê quán, hỏi thăm người đọc) theo mẫu:",
          modelDe: "Guten Tag! Mein Name ist Giap Nguyen.\nIch komme aus Vietnam.\nIch bin neu im Deutschkurs.\nWie heißen Sie und woher kommen Sie?",
          modelVi: "Xin chào! Tên tôi là Giáp Nguyễn.\nTôi đến từ Việt Nam.\nTôi là học viên mới trong lớp tiếng Đức.\nNgài tên là gì và đến từ đâu ạ?",
          fillExercises: [
            { prompt: "Tôi tên là Nicole: Ich ( ______ ) Nicole.", accepted: ["heiße", "bin"], hint: "Dùng heißen (nhớ ký tự ß) hoặc sein" },
            { prompt: "Bạn khỏe không (lịch sự)? Wie geht es ( ______ )?", accepted: ["Ihnen"], hint: "Đại từ ngôi Sie ở dạng lịch sự (viết hoa I!)" },
            { prompt: "Tôi đến từ Thụy Sĩ: Ich komme aus ( _________ ).", accepted: ["der Schweiz"], hint: "der Schweiz (nhớ viết hoa Schweiz)" }
          ]
        }
      },

      // =======================================================================
      // LEKTION 2: ICH BIN JOURNALISTIN (MENSCHEN A1.1 - MODUL 1)
      // =======================================================================
      "2": {
        id: "2",
        module: "Modul 1 · Lektion 2",
        titleDe: "Ich bin Journalistin",
        titleVi: "Tôi là nhà báo (Nghề nghiệp & Số đếm)",
        topic: "Nghề nghiệp, Nơi làm việc, Tình trạng hôn nhân & Số đếm 0–1000",
        summary: "Học cách nói nghề nghiệp (phân biệt nam/nữ với đuôi -in), chia động từ haben & động từ có đuôi -t/-d (arbeiten), đặt câu hỏi Có/Không (Ja/Nein-Fragen) và hệ thống số đếm ngược đặc trưng tiếng Đức.",
        grammar: [
          {
            id: "g2_1",
            title: "1. Nghề nghiệp (Berufe): Giống đực vs Giống cái (-in) & KHÔNG dùng mạo từ",
            level: "Menschen A1.1 · Lektion 2",
            meaning: "Khi nói 'Tôi là + nghề nghiệp' với động từ sein / arbeiten als, tiếng Đức KHÔNG dùng mạo từ ein/eine! Và nghề của nữ thường thêm đuôi -in.",
            formula: "Ich bin + [Nghề nghiệp] (KHÔNG có ein/eine!) | Nam + -in → Nữ",
            table: {
              headers: ["Nam (der ...)", "Nữ (die ... + -in)", "Nghĩa tiếng Việt"],
              rows: [
                ["der Journalist", "die Journalistin", "nhà báo"],
                ["der Lehrer", "die Lehrerin", "giáo viên"],
                ["der Student", "die Studentin", "sinh viên đại học"],
                ["der Ingenieur", "die Ingenieurin", "kỹ sư"],
                ["der Arzt ⚡", "die Ärztin (a → ä!)", "bác sĩ"],
                ["der Koch ⚡", "die Köchin (o → ö!)", "đầu bếp"]
              ]
            },
            explanation: "• **Cực quan trọng:** Tiếng Anh nói *I am **a** journalist*, nhưng tiếng Đức nói **`Ich bin Journalistin.`** (KHÔNG thêm `eine`!).\n• Nói công việc cụ thể kèm nơi làm việc:\n  - **`Ich arbeite als`** + Nghề nghiệp (*Tôi làm việc với tư cách là...*)\n  - **`Ich arbeite bei`** + Tên công ty (*Tôi làm việc tại công ty...*)\n  - **`Ich arbeite in`** + Địa điểm/thành phố (*Tôi làm việc ở...*)",
            examples: [
              { de: "Was sind Sie von Beruf? – Ich bin Ingenieur.", vi: "Ngài làm nghề gì ạ? – Tôi là kỹ sư." },
              { de: "Nicole arbeitet als Journalistin bei einer Zeitung.", vi: "Nicole làm nhà báo tại một tờ báo." },
              { de: "Ich mache eine Ausbildung als Mechatroniker.", vi: "Tôi đang học nghề kỹ thuật viên cơ điện tử." }
            ],
            exercises: [
              { prompt: "Chuyển nghề 'der Lehrer' (thầy giáo) sang nữ (cô giáo, bỏ mạo từ):", answer: "Lehrerin", hint: "Thêm đuôi -in" },
              { prompt: "Chuyển nghề 'der Arzt' (bác sĩ nam) sang nữ (bỏ mạo từ, chú ý Umlaut!):", answer: "Ärztin", hint: "a đổi thành ä + -in!" },
              { prompt: "Điền giới từ: Ich arbeite ( ___ ) Siemens. (tại công ty Siemens)", answer: "bei", hint: "Làm việc tại tên công ty dùng 'bei'" }
            ]
          },
          {
            id: "g2_2",
            title: "2. Chia động từ 'haben' (có), 'arbeiten' (làm việc) & Câu hỏi Ja/Nein",
            level: "Menschen A1.1 · Lektion 2",
            meaning: "Nắm cách chia động từ 'haben' (rất hay gặp), quy tắc thêm -e- đệm cho động từ thân kết thúc bằng -t/-d (arbeiten), và đảo động từ lên vị trí số 1 cho câu hỏi Có/Không.",
            formula: "Ja/Nein-Frage: [1. Động từ đã chia] + [2. Chủ ngữ] + ... ?",
            table: {
              headers: ["Chủ ngữ", "haben (có) ⚡", "arbeiten (làm việc) *thêm -e-", "machen (làm)"],
              rows: [
                ["ich", "habe", "arbeite", "mache"],
                ["du", "hast (bỏ b!)", "arbeitest", "machst"],
                ["er / sie / es", "hat (bỏ b!)", "arbeitet", "macht"],
                ["wir / sie / Sie", "haben", "arbeiten", "machen"],
                ["ihr", "habt", "arbeitet", "macht"]
              ]
            },
            explanation: "• **`haben`:** Ở ngôi `du` và `er/sie/es` bỏ chữ `b` → **`du hast`**, **`er/sie/es hat`**.\n• **`arbeiten` (thân kết thúc bằng `-t` hoặc `-d`):** Ở ngôi `du`, `er/sie/es`, `ihr` phải chèn thêm âm **`-e-`** để dễ đọc → `du arbeitest`, `er arbeitet`, `ihr arbeitet`.\n• **Câu hỏi Có/Không (Ja/Nein-Frage):** Đưa động từ lên **vị trí số 1**! Ví dụ: *`**Sind** Sie verheiratet?` — `Ja, ich bin verheiratet.` / `Nein, ich bin ledig.`*",
            examples: [
              { de: "Haben Sie Kinder? – Ja, ich habe zwei Kinder.", vi: "Ngài có con chưa ạ? – Vâng, tôi có hai người con." },
              { de: "Arbeitest du in Berlin? – Nein, ich studiere noch.", vi: "Cậu làm việc ở Berlin à? – Không, mình vẫn đang học đại học." },
              { de: "Sind Sie verheiratet? – Nein, ich bin ledig.", vi: "Ngài đã kết hôn chưa? – Chưa, tôi còn độc thân." }
            ],
            exercises: [
              { prompt: "Chia 'haben': ( ______ ) du Kinder?", answer: "Hast", hint: "du + haben bỏ b (viết hoa đầu câu)" },
              { prompt: "Chia 'arbeiten': Er ( _________ ) als Arzt in Hamburg.", answer: "arbeitet", hint: "Thân arbeit- kết thúc bằng t nên thêm -et" },
              { prompt: "Chia 'sein': ( ______ ) Sie Student?", answer: "Sind", hint: "Đảo động từ lên đầu câu hỏi Ja/Nein" }
            ]
          },
          {
            id: "g2_3",
            title: "3. Số đếm tiếng Đức (Zahlen 0–100) — Mẹo đọc ngược cực dễ!",
            level: "Menschen A1.1 · Lektion 2",
            meaning: "Từ 21 trở đi, tiếng Đức đọc HÀNG ĐƠN VỊ TRƯỚC rồi mới đến 'und' + HÀNG CHỤC!",
            formula: "21 = ein-und-zwanzig (1 và 20) | 35 = fünf-und-dreißig (5 và 30)",
            table: {
              headers: ["0–12", "13–19 (+ zehn)", "Hàng chục (+ zig / ßig)", "Số ghép (Đọc ngược!)"],
              rows: [
                ["0 null · 1 eins · 2 zwei", "13 dreizehn", "20 zwanzig", "21 einundzwanzig (bỏ s ở eins!)"],
                ["3 drei · 4 vier · 5 fünf", "14 vierzehn", "30 dreißig (dùng ß!)", "25 fünfundzwanzig"],
                ["6 sechs · 7 sieben · 8 acht", "16 sechzehn (bỏ s!)", "60 sechzig (bỏ s!)", "34 vierunddreißig"],
                ["9 neun · 10 zehn · 11 elf · 12 zwölf", "17 siebzehn (bỏ en!)", "70 siebzig (bỏ en!) · 100 hundert", "99 neunundneunzig"]
              ]
            },
            explanation: "• **4 bẫy chính tả số đếm hay thi A1 nhất:**\n  1. `16 = sechzehn`, `60 = sechzig` (bỏ chữ `s` của `sechs`).\n  2. `17 = siebzehn`, `70 = siebzig` (bỏ `en` của `sieben`).\n  3. `30 = dreißig` (dùng `ß`, tất cả chục khác dùng `z`: zwanzig, vierzig...).\n  4. `21 = einundzwanzig` (bỏ `s` của `eins`).",
            examples: [
              { de: "Wie alt sind Sie? – Ich bin achtundzwanzig Jahre alt.", vi: "Ngài bao nhiêu tuổi rồi ạ? – Tôi 28 tuổi." },
              { de: "Meine Telefonnummer ist null-eins-sieben-sechs...", vi: "Số điện thoại của tôi là 0-1-7-6..." }
            ],
            exercises: [
              { prompt: "Viết số 21 bằng chữ tiếng Đức:", answer: "einundzwanzig", hint: "1 (ein) + und + 20 (zwanzig)" },
              { prompt: "Viết số 30 bằng chữ tiếng Đức (chú ý chữ ß!):", answer: "dreißig", hint: "drei + ßig" },
              { prompt: "Viết số 17 bằng chữ tiếng Đức:", answer: "siebzehn", hint: "sieben bỏ -en + zehn" }
            ]
          }
        ],
        vocabulary: [
          {
            category: "💼 Nghề nghiệp & Công việc (Berufe & Arbeit)",
            words: [
              { article: "der", de: "Beruf", plural: "die Berufe", vi: "nghề nghiệp", en: "profession, job", pron: "[bờ-ru-ph]", note: "Câu hỏi chuẩn: 'Was sind Sie von Beruf?' hoặc 'Was machen Sie beruflich?'.", examples: [{ de: "Was sind Sie von Beruf?", vi: "Ngài làm nghề gì ạ?" }, { de: "Mein Beruf macht mir viel Spaß.", vi: "Nghề nghiệp của tôi mang lại cho tôi rất nhiều niềm vui." }] },
              { article: "die", de: "Journalistin", plural: "die Journalisten / -innen", vi: "nhà báo (nữ)", en: "journalist (f)", pron: "[giuốc-na-lít-xtin]", note: "Nam là 'der Journalist'. Tiêu đề Bài 2 Menschen A1.1!", examples: [{ de: "Ich bin Journalistin von Beruf.", vi: "Nghề của tôi là nhà báo." }, { de: "Sie arbeitet als Journalistin bei einer Zeitung.", vi: "Cô ấy làm nhà báo cho một tờ báo." }] },
              { article: "der", de: "Arzt", plural: "die Ärzte", vi: "bác sĩ (nam)", en: "doctor (m)", pron: "[a-ts-t]", note: "Nữ: 'die Ärztin' (chú ý a → ä!).", examples: [{ de: "Mein Vater ist Arzt.", vi: "Bố tôi là bác sĩ." }, { de: "Ich gehe heute zum Arzt.", vi: "Hôm nay tôi đi khám bác sĩ." }] },
              { article: "der", de: "Ingenieur", plural: "die Ingenieure", vi: "kỹ sư (nam)", en: "engineer (m)", pron: "[in-giê-ni-ơ]", note: "Nữ: 'die Ingenieurin'.", examples: [{ de: "Er arbeitet als Ingenieur bei BMW.", vi: "Anh ấy làm kỹ sư tại hãng BMW." }, { de: "Viele Studenten möchten Ingenieur werden.", vi: "Nhiều sinh viên muốn trở thành kỹ sư." }] },
              { article: "der", de: "Student", plural: "die Studenten", vi: "sinh viên đại học (nam)", en: "university student (m)", pron: "[s-tu-đent]", note: "Nữ: 'die Studentin'. Học sinh phổ thông gọi là 'der Schüler / die Schülerin'.", examples: [{ de: "Ich bin Student und studiere Informatik.", vi: "Tôi là sinh viên và học ngành Tin học." }, { de: "Sie ist Studentin an der Universität.", vi: "Cô ấy là sinh viên tại trường đại học." }] },
              { article: "die", de: "Ausbildung", plural: "die Ausbildungen", vi: "đào tạo nghề (du học nghề Đức)", en: "vocational training", pron: "[ao-x-bin-đung]", note: "Cụm từ cực quen với người Việt ở Đức: 'eine Ausbildung machen' (học nghề).", examples: [{ de: "Ich mache eine Ausbildung als Krankenpfleger.", vi: "Tôi đang học nghề điều dưỡng." }, { de: "Die Ausbildung dauert drei Jahre.", vi: "Chương trình đào tạo nghề kéo dài 3 năm." }] },
              { article: "das", de: "Praktikum", plural: "die Praktika", vi: "kỳ thực tập", en: "internship", pron: "[p-rắc-ti-kum]", note: "Cụm cố định: 'ein Praktikum machen' (đi thực tập).", examples: [{ de: "Paco macht ein Praktikum in München.", vi: "Paco đang thực tập tại Munich." }, { de: "Ich suche ein Praktikum bei einer Firma.", vi: "Tôi đang tìm một vị trí thực tập tại một công ty." }] },
              { article: "", de: "arbeiten", plural: "", vi: "làm việc", en: "to work", pron: "[a-bai-tần]", note: "arbeiten als (làm nghề gì) / bei (tại công ty) / in (tại địa điểm).", examples: [{ de: "Wo arbeiten Sie?", vi: "Ngài làm việc ở đâu ạ?" }, { de: "Ich arbeite als Lehrer in Hanoi.", vi: "Tôi làm giáo viên ở Hà Nội." }] },
              { article: "", de: "studieren", plural: "", vi: "học đại học / nghiên cứu chuyên ngành", en: "to study (at university)", pron: "[s-tu-đi-rần]", note: "Phân biệt: 'studieren' = học đại học/chuyên ngành; 'lernen' = học nói chung (học tiếng Đức, học bài).", examples: [{ de: "Was studierst du? – Ich studiere Medizin.", vi: "Cậu học ngành gì? – Mình học ngành Y." }, { de: "Er studiert in Deutschland.", vi: "Anh ấy học đại học ở Đức." }] }
            ]
          },
          {
            category: "💍 Tình trạng hôn nhân & Tuổi tác (Familienstand & Alter)",
            words: [
              { article: "", de: "verheiratet", plural: "", vi: "đã kết hôn", en: "married", pron: "[phe-hai-ra-tợt]", note: "Dùng với động từ 'sein': Ich bin verheiratet.", examples: [{ de: "Sind Sie verheiratet?", vi: "Ngài đã kết hôn chưa ạ?" }, { de: "Ja, ich bin seit drei Jahren verheiratet.", vi: "Vâng, tôi đã kết hôn được 3 năm rồi." }] },
              { article: "", de: "ledig", plural: "", vi: "độc thân (chưa từng kết hôn)", en: "single", pron: "[lê-đích]", note: "Khác với 'geschieden' (đã ly hôn).", examples: [{ de: "Ich bin 25 Jahre alt und ledig.", vi: "Tôi 25 tuổi và còn độc thân." }, { de: "Mein Bruder ist noch ledig.", vi: "Anh trai tôi vẫn còn độc thân." }] },
              { article: "", de: "geschieden", plural: "", vi: "đã ly hôn", en: "divorced", pron: "[gờ-si-đần]", note: "Gặp trong mọi biểu mẫu đăng ký giấy tờ (Formular) tại Đức.", examples: [{ de: "Er ist geschieden und hat ein Kind.", vi: "Anh ấy đã ly hôn và có một người con." }, { de: "Sind Sie ledig, verheiratet oder geschieden?", vi: "Ngài độc thân, đã kết hôn hay đã ly hôn?" }] },
              { article: "das", de: "Jahr", plural: "die Jahre", vi: "năm (tuổi)", en: "year", pron: "[ya]", note: "Nói tuổi: 'Ich bin [số] Jahre alt.'", examples: [{ de: "Ich bin sechsundzwanzig Jahre alt.", vi: "Tôi 26 tuổi." }, { de: "Wie alt bist du?", vi: "Bạn bao nhiêu tuổi?" }] },
              { article: "das", de: "Kind", plural: "die Kinder", vi: "đứa trẻ, con cái", en: "child", pron: "[kin-t]", note: "Số nhiều 'die Kinder'. 1 con: ein Kind / 2 con: zwei Kinder.", examples: [{ de: "Haben Sie Kinder?", vi: "Ngài có con không ạ?" }, { de: "Ja, ich habe zwei Kinder.", vi: "Vâng, tôi có hai đứa con." }] }
            ]
          }
        ],
        dialogues: [
          {
            title: "Dialog: Phỏng vấn nhanh về nghề nghiệp (Menschen A1.1 · Lektion 2)",
            context: "Hai đồng nghiệp mới trò chuyện về công việc và cuộc sống cá nhân.",
            lines: [
              { speaker: "Anna", de: "Hallo! Was machen Sie beruflich?", vi: "Xin chào! Anh làm nghề gì ạ?" },
              { speaker: "Lukas", de: "Ich bin Ingenieur und arbeite bei Siemens. Und Sie?", vi: "Tôi là kỹ sư và làm việc tại Siemens. Còn chị?" },
              { speaker: "Anna", de: "Ich bin Journalistin von Beruf. Ich arbeite bei einer Zeitung in Berlin.", vi: "Nghề của tôi là nhà báo. Tôi làm việc cho một tờ báo ở Berlin." },
              { speaker: "Lukas", de: "Sehr interessant! Sind Sie verheiratet?", vi: "Rất thú vị! Chị đã kết hôn chưa ạ?" },
              { speaker: "Anna", de: "Ja, ich bin verheiratet und habe ein Kind. Und Sie?", vi: "Vâng, tôi đã kết hôn và có một con. Còn anh?" },
              { speaker: "Lukas", de: "Ich bin ledig und 29 Jahre alt.", vi: "Tôi còn độc thân và 29 tuổi." }
            ],
            questions: [
              { q: "Lukas làm nghề gì và ở đâu?", options: ["Nhà báo ở Berlin", "Kỹ sư tại Siemens", "Bác sĩ ở Munich", "Sinh viên đại học"], correct: 1, explanation: "Lukas nói: 'Ich bin Ingenieur und arbeite bei Siemens.'" },
              { q: "Câu nào sau đây ĐÚNG về Anna?", options: ["Anna còn độc thân", "Anna có hai người con", "Anna đã kết hôn và có 1 con", "Anna 29 tuổi"], correct: 2, explanation: "Anna nói: 'Ja, ich bin verheiratet und habe ein Kind.'" }
            ]
          }
        ],
        speaking: [
          { situation: "Hỏi nghề nghiệp (2 cách lịch sự)", de: "Was sind Sie von Beruf? / Was machen Sie beruflich?", vi: "Ngài làm nghề gì ạ?" },
          { situation: "Trả lời nghề nghiệp + công ty", de: "Ich bin Student / Ich arbeite als Ingenieur bei ...", vi: "Tôi là sinh viên / Tôi làm kỹ sư tại ..." },
          { situation: "Hỏi & nói tuổi tác", de: "Wie alt sind Sie? – Ich bin vierundzwanzig Jahre alt.", vi: "Ngài bao nhiêu tuổi? – Tôi 24 tuổi." }
        ],
        reading: {
          title: "Steckbrief: Drei Menschen, drei Berufe (Hồ sơ 3 nhân vật)",
          textDe: "Das ist Lena. Sie ist 24 Jahre alt und kommt aus Österreich. Sie ist Studentin und studiert Informatik in Wien. Sie ist ledig und hat keine Kinder. Das ist Herr Bauer. Er ist 42 Jahre alt und arbeitet als Arzt in München. Er ist verheiratet und hat zwei Kinder. Und das ist Minh. Er kommt aus Vietnam und macht jetzt eine Ausbildung als Mechatroniker in Berlin.",
          textVi: "Đây là Lena. Cô ấy 24 tuổi và đến từ Áo. Cô ấy là sinh viên và học ngành Tin học tại Vienna. Cô ấy còn độc thân và không có con. Đây là ông Bauer. Ông ấy 42 tuổi và làm bác sĩ tại Munich. Ông ấy đã kết hôn và có hai người con. Còn đây là Minh. Cậu ấy đến từ Việt Nam và hiện đang học nghề kỹ thuật viên cơ điện tử tại Berlin.",
          questions: [
            { q: "Lena đang học ngành gì ở Vienna (Wien)?", options: ["Medizin (Y khoa)", "Informatik (Tin học)", "Journalistik (Báo chí)", "Mechatronik (Cơ điện tử)"], correct: 1, explanation: "'Sie ist Studentin und studiert Informatik in Wien.'" },
            { q: "Ông Bauer có mấy người con?", options: ["Không có con", "1 người con", "2 người con", "3 người con"], correct: 2, explanation: "'Er ist verheiratet und hat zwei Kinder.'" }
          ]
        },
        writing: {
          title: "Viết hồ sơ cá nhân (Steckbrief)",
          prompt: "Viết 4–5 câu giới thiệu tuổi tác, nghề nghiệp/ngành học, nơi làm việc và tình trạng hôn nhân của bạn:",
          modelDe: "Ich heiße Minh und bin 27 Jahre alt.\nIch komme aus Vietnam.\nIch arbeite als Ingenieur bei einer Firma in Hanoi.\nIch bin ledig und habe keine Kinder.",
          modelVi: "Tôi tên là Minh và 27 tuổi.\nTôi đến từ Việt Nam.\nTôi làm kỹ sư tại một công ty ở Hà Nội.\nTôi còn độc thân và chưa có con.",
          fillExercises: [
            { prompt: "Tôi là nhà báo (nữ, KHÔNG thêm mạo từ): Ich bin ( ____________ ).", accepted: ["Journalistin"], hint: "Journalist + -in" },
            { prompt: "Anh ấy làm việc tại Berlin: Er ( _________ ) in Berlin.", accepted: ["arbeitet"], hint: "arbeiten ngôi er thêm -et" },
            { prompt: "Bạn có con không (ngôi du)? ( ______ ) du Kinder?", accepted: ["Hast"], hint: "haben ngôi du → Hast" }
          ]
        }
      },

      // =======================================================================
      // LEKTION 3: DAS IST MEINE MUTTER (MENSCHEN A1.1 - MODUL 1)
      // =======================================================================
      "3": {
        id: "3",
        module: "Modul 1 · Lektion 3",
        titleDe: "Das ist meine Mutter",
        titleVi: "Đây là mẹ tôi (Gia đình & Ngôn ngữ)",
        topic: "Các thành viên gia đình, Đại từ sở hữu (mein/dein), Ngôn ngữ & Động từ bất quy tắc 'sprechen'",
        summary: "Hoàn thiện Modul 1 của Menschen A1.1: Giới thiệu gia đình với đại từ sở hữu mein/meine – dein/deine, chia động từ đổi nguyên âm 'sprechen' (e → i), phân biệt wohnen/leben và câu phủ định với 'nicht'.",
        grammar: [
          {
            id: "g3_1",
            title: "1. Đại từ sở hữu (Possessivartikel): mein / meine & dein / deine",
            level: "Menschen A1.1 · Lektion 3",
            meaning: "Đuôi của 'mein' (của tôi) và 'dein' (của bạn) phụ thuộc hoàn toàn vào GIỐNG của danh từ đứng ngay sau nó!",
            formula: "der / das → mein, dein | die (cái & số nhiều) → meine, deine",
            table: {
              headers: ["Giống danh từ (Artikel)", "của tôi (ich)", "của bạn (du)", "Ví dụ chuẩn"],
              rows: [
                ["🔵 der (Giống đực)", "mein", "dein", "mein Vater, dein Bruder"],
                ["🟢 das (Giống trung)", "mein", "dein", "mein Kind, dein Baby"],
                ["🔴 die (Giống cái)", "meine (+ e)", "deine (+ e)", "meine Mutter, deine Schwester"],
                ["🟣 die (Số nhiều · Pl.)", "meine (+ e)", "deine (+ e)", "meine Eltern, deine Kinder"]
              ]
            },
            explanation: "• **Mẹo siêu dễ nhớ:** Cứ thấy danh từ giống **`die`** (dù là số ít giống cái như *die Mutter* hay số nhiều như *die Eltern*) → **THÊM `-e`** (`meine`, `deine`, `Ihre`)!\n• Ở ngôi lịch sự `Sie`: `Ihr` (đực/trung) / `Ihre` (cái/số nhiều) — luôn viết hoa chữ `I`!",
            examples: [
              { de: "Das ist mein Vater und das ist meine Mutter.", vi: "Đây là bố tôi và đây là mẹ tôi." },
              { de: "Sind das deine Eltern? – Ja, das sind meine Eltern.", vi: "Kia là bố mẹ cậu phải không? – Ừ, đó là bố mẹ mình." },
              { de: "Wie heißt deine Schwester? – Meine Schwester heißt Mai.", vi: "Em gái cậu tên gì? – Em gái mình tên là Mai." }
            ],
            exercises: [
              { prompt: "Điền mein / meine: Das ist ( ______ ) Mutter. (die Mutter)", answer: "meine", hint: "Mutter là giống cái (die) → thêm -e" },
              { prompt: "Điền mein / meine: Das ist ( ______ ) Bruder. (der Bruder)", answer: "mein", hint: "Bruder là giống đực (der) → mein" },
              { prompt: "Điền dein / deine: Wo wohnen ( ______ ) Eltern? (die Eltern · Pl.)", answer: "deine", hint: "Eltern là số nhiều (die) → thêm -e" }
            ]
          },
          {
            id: "g3_2",
            title: "2. Động từ đổi nguyên âm 'sprechen' (e → i) & 'wohnen / leben'",
            level: "Menschen A1.1 · Lektion 3",
            meaning: "Một số động từ mạnh trong tiếng Đức đổi nguyên âm gốc (e → i) CHỈ ở hai ngôi: du và er/sie/es!",
            formula: "sprechen: ich spreche | du sprichst ⚡ | er/sie/es spricht ⚡ | wir/Sie sprechen",
            table: {
              headers: ["Chủ ngữ", "sprechen (nói ngôn ngữ) ⚡", "wohnen (sống/cư trú)", "leben (sinh sống)"],
              rows: [
                ["ich", "spreche", "wohne", "lebe"],
                ["du", "sprichst (e → i!)", "wohnst", "lebst"],
                ["er / sie / es", "spricht (e → i!)", "wohnt", "lebt"],
                ["wir / sie / Sie", "sprechen", "wohnen", "leben"],
                ["ihr", "sprecht (KHÔNG đổi!)", "wohnt", "lebt"]
              ]
            },
            explanation: "• **Cảnh giác ngôi `ihr`:** Rất nhiều người học nhầm `ihr spricht` ❌ → SAI! Sự đổi nguyên âm `e → i` **CHỈ xảy ra ở `du` và `er/sie/es`**, còn `ihr` giữ nguyên: **`ihr sprecht`** ✅!\n• **Cách dùng `sprechen`:** `Ich spreche Vietnamesisch, Englisch und ein bisschen Deutsch.` (Tôi nói tiếng Việt, tiếng Anh và một chút tiếng Đức).",
            examples: [
              { de: "Welche Sprachen sprichst du? – Ich spreche Deutsch und Englisch.", vi: "Cậu nói những ngôn ngữ nào? – Mình nói tiếng Đức và tiếng Anh." },
              { de: "Meine Schwester spricht sehr gut Französisch.", vi: "Chị gái tôi nói tiếng Pháp rất giỏi." },
              { de: "Wir wohnen in Berlin, aber meine Eltern leben in Vietnam.", vi: "Chúng tôi sống ở Berlin, nhưng bố mẹ tôi sống ở Việt Nam." }
            ],
            exercises: [
              { prompt: "Chia 'sprechen': Welche Sprachen ( _________ ) du?", answer: "sprichst", hint: "Đổi e → i ở ngôi du!" },
              { prompt: "Chia 'sprechen': Meine Mutter ( _________ ) Vietnamesisch.", answer: "spricht", hint: "Đổi e → i ở ngôi sie (cô ấy/bà ấy)!" },
              { prompt: "Chia 'sprechen': ( _________ ) ihr Deutsch?", answer: "Sprecht", hint: "Ngôi ihr KHÔNG đổi nguyên âm (viết hoa đầu câu)" }
            ]
          },
          {
            id: "g3_3",
            title: "3. Câu phủ định cơ bản với 'nicht' & Câu hỏi khẳng định lại 'Doch!'",
            level: "Menschen A1.1 · Lektion 3",
            meaning: "Dùng 'nicht' để phủ định tính từ, trạng từ, động từ hoặc địa điểm; và dùng 'Doch!' để phản bác lại một câu hỏi có từ phủ định.",
            formula: "Phủ định câu hỏi ('Kommst du nicht?') → Có chứ! = 'Doch!' (KHÔNG dùng 'Ja!')",
            explanation: "• **Vị trí của `nicht`:**\n  - Đứng **trước** tính từ / trạng từ / giới từ chỉ nơi chốn: *Er ist **nicht** verheiratet. / Ich wohne **nicht** in Berlin.*\n  - Đứng **cuối câu** khi phủ định trực tiếp động từ: *Das stimmt **nicht**.*\n• **Vũ khí bí mật tiếng Đức — `Doch!`:** Khi ai đó hỏi câu có `nicht` hoặc `kein` (*Sprechen Sie **nicht** Deutsch?* — Ngài không nói tiếng Đức à?), nếu câu trả lời là **CÓ chứ!**, tiếng Đức BẮT BUỘC dùng **`Doch!`** thay vì `Ja!`.",
            examples: [
              { de: "Wohnen Sie in München? – Nein, ich wohne nicht in München.", vi: "Ngài sống ở Munich à? – Không, tôi không sống ở Munich." },
              { de: "Sprichst du kein Deutsch? – Doch, ich spreche ein bisschen Deutsch!", vi: "Cậu không biết nói tiếng Đức à? – Có chứ, mình nói được một chút tiếng Đức!" }
            ],
            exercises: [
              { prompt: "Điền từ phản bác (Có chứ!): Kommst du nicht aus Berlin? – ( ______ ), ich komme aus Berlin!", answer: "Doch", hint: "Phản bác câu hỏi phủ định dùng Doch!" },
              { prompt: "Điền từ phủ định: Das stimmt ( ______ ). (Điều đó không đúng)", answer: "nicht", hint: "Phủ định động từ stimmt" }
            ]
          }
        ],
        vocabulary: [
          {
            category: "👨‍👩‍👧‍👦 Thành viên Gia đình (Die Familie)",
            words: [
              { article: "die", de: "Familie", plural: "die Familien", vi: "gia đình", en: "family", pron: "[pha-mi-li-ờ]", note: "Nhấn trọng âm vào vần '-mi-'.", examples: [{ de: "Meine Familie ist sehr groß.", vi: "Gia đình tôi rất đông người." }, { de: "Ich lebe mit meiner Familie in Hanoi.", vi: "Tôi sống cùng gia đình ở Hà Nội." }] },
              { article: "die", de: "Eltern", plural: "die Eltern (chỉ có Pl.)", vi: "bố mẹ, phụ huynh", en: "parents", pron: "[en-tơ-n]", note: "Luôn ở dạng số nhiều (die Eltern) → chia động từ số nhiều: Meine Eltern wohnen...", examples: [{ de: "Meine Eltern leben in Vietnam.", vi: "Bố mẹ tôi sống ở Việt Nam." }, { de: "Wo wohnen deine Eltern?", vi: "Bố mẹ cậu sống ở đâu?" }] },
              { article: "der", de: "Vater", plural: "die Väter", vi: "bố, cha", en: "father", pron: "[pha-tơ]", note: "Thân mật gọi là 'der Papa'. Số nhiều đổi a → ä: die Väter.", examples: [{ de: "Das ist mein Vater.", vi: "Đây là bố của tôi." }, { de: "Mein Vater ist 55 Jahre alt.", vi: "Bố tôi 55 tuổi." }] },
              { article: "die", de: "Mutter", plural: "die Mütter", vi: "mẹ", en: "mother", pron: "[mút-tơ]", note: "Thân mật gọi là 'die Mama'. Số nhiều: die Mütter.", examples: [{ de: "Das ist meine Mutter.", vi: "Đây là mẹ tôi." }, { de: "Meine Mutter kocht sehr gut.", vi: "Mẹ tôi nấu ăn rất ngon." }] },
              { article: "der", de: "Bruder", plural: "die Brüder", vi: "anh trai / em trai", en: "brother", pron: "[b-ru-đơ]", note: "Tiếng Đức không phân biệt anh/em trong từ gốc (muốn rõ thêm älterer/jüngerer Bruder).", examples: [{ de: "Ich habe einen Bruder.", vi: "Tôi có một anh/em trai." }, { de: "Mein Bruder studiert in Deutschland.", vi: "Anh/em trai tôi học đại học ở Đức." }] },
              { article: "die", de: "Schwester", plural: "die Schwestern", vi: "chị gái / em gái", en: "sister", pron: "[sh-vét-xtơ]", note: "Anh chị em nói chung là 'die Geschwister' (Pl.).", examples: [{ de: "Meine Schwester heißt Linh.", vi: "Chị/em gái tôi tên là Linh." }, { de: "Hast du Geschwister? – Ja, eine Schwester.", vi: "Cậu có anh chị em không? – Có, một chị/em gái." }] },
              { article: "die", de: "Geschwister", plural: "die Geschwister (Pl.)", vi: "anh chị em ruột", en: "siblings", pron: "[gờ-sh-vít-xtơ]", note: "Dùng rất thường xuyên khi hỏi: 'Hast du Geschwister?'.", examples: [{ de: "Ich habe zwei Geschwister: einen Bruder und eine Schwester.", vi: "Tôi có hai anh chị em: một anh trai và một em gái." }, { de: "Haben Sie Geschwister?", vi: "Ngài có anh chị em không ạ?" }] },
              { article: "der", de: "Sohn", plural: "die Söhne", vi: "con trai", en: "son", pron: "[dôn]", note: "Số nhiều: die Söhne.", examples: [{ de: "Das ist mein Sohn Tim.", vi: "Đây là con trai tôi, Tim." }, { de: "Ihr Sohn ist fünf Jahre alt.", vi: "Con trai của cô ấy 5 tuổi." }] },
              { article: "die", de: "Tochter", plural: "die Töchter", vi: "con gái", en: "daughter", pron: "[tốc-tơ]", note: "Số nhiều: die Töchter.", examples: [{ de: "Meine Tochter lernt Englisch und Deutsch.", vi: "Con gái tôi học tiếng Anh và tiếng Đức." }, { de: "Sie haben eine Tochter und einen Sohn.", vi: "Họ có một con gái và một con trai." }] },
              { article: "der", de: "Großvater", plural: "die Großväter", vi: "ông nội / ông ngoại", en: "grandfather", pron: "[g-rô-x-pha-tơ]", note: "Thân mật gọi là 'der Opa'. Bà là 'die Großmutter / die Oma'; ông bà là 'die Großeltern'.", examples: [{ de: "Mein Großvater wohnt auf dem Land.", vi: "Ông tôi sống ở vùng quê." }, { de: "Meine Oma und mein Opa leben in München.", vi: "Bà và ông tôi sống ở Munich." }] }
            ]
          },
          {
            category: "🌍 Ngôn ngữ & Nơi ở (Sprachen & Wohnort)",
            words: [
              { article: "die", de: "Sprache", plural: "die Sprachen", vi: "ngôn ngữ", en: "language", pron: "[sh-p-ra-khờ]", note: "'sp' đầu từ đọc /shp/!", examples: [{ de: "Welche Sprachen sprechen Sie?", vi: "Ngài nói những ngôn ngữ nào ạ?" }, { de: "Ich spreche drei Sprachen.", vi: "Tôi nói được ba thứ tiếng." }] },
              { article: "", de: "sprechen", plural: "", vi: "nói (ngôn ngữ)", en: "to speak", pron: "[sh-p-re-chần]", note: "Đổi e → i: du sprichst, er/sie/es spricht!", examples: [{ de: "Ich spreche Vietnamesisch, Englisch und ein bisschen Deutsch.", vi: "Tôi nói tiếng Việt, tiếng Anh và một chút tiếng Đức." }, { de: "Sprichst du auch Koreanisch?", vi: "Cậu cũng nói tiếng Hàn nữa à?" }] },
              { article: "", de: "wohnen", plural: "", vi: "cư trú, ở (địa chỉ/thành phố)", en: "to live, reside", pron: "[vô-nần]", note: "Hỏi nơi ở: 'Wo wohnen Sie? – Ich wohne in Berlin.'", examples: [{ de: "Wo wohnst du jetzt?", vi: "Bây giờ cậu đang sống ở đâu?" }, { de: "Wir wohnen in einem Haus in Hamburg.", vi: "Chúng tôi sống trong một ngôi nhà ở Hamburg." }] },
              { article: "", de: "ein bisschen", plural: "", vi: "một chút, một ít", en: "a little bit", pron: "[ain bít-x-chần]", note: "Câu nói cực hữu ích khi mới học: 'Ich spreche nur ein bisschen Deutsch.'", examples: [{ de: "Ich spreche ein bisschen Deutsch.", vi: "Tôi nói được một chút tiếng Đức." }, { de: "Kannst du ein bisschen langsamer sprechen?", vi: "Cậu có thể nói chậm hơn một chút không?" }] },
              { article: "die", de: "Stadt", plural: "die Städte", vi: "thành phố", en: "city", pron: "[sh-tát]", note: "'st' đầu từ đọc /sht/! Số nhiều: die Städte.", examples: [{ de: "Berlin ist eine große Stadt.", vi: "Berlin là một thành phố lớn." }, { de: "Ich wohne in der Stadt.", vi: "Tôi sống ở thành phố." }] }
            ]
          }
        ],
        dialogues: [
          {
            title: "Dialog: Xem ảnh gia đình (Menschen A1.1 · Lektion 3)",
            context: "Nicole cho Paco xem bức ảnh gia đình mình trên điện thoại.",
            lines: [
              { speaker: "Paco", de: "Oh, ein schönes Foto! Wer ist das?", vi: "Ồ, bức ảnh đẹp quá! Đây là ai vậy?" },
              { speaker: "Nicole", de: "Das sind meine Eltern. Mein Vater heißt Peter und meine Mutter heißt Sabine.", vi: "Đó là bố mẹ mình. Bố mình tên là Peter còn mẹ mình tên là Sabine." },
              { speaker: "Paco", de: "Wo wohnen deine Eltern?", vi: "Bố mẹ cậu sống ở đâu?" },
              { speaker: "Nicole", de: "Sie wohnen in Wien. Und das hier ist mein Bruder Lukas.", vi: "Bố mẹ sống ở Vienna. Còn đây là anh trai mình, Lukas." },
              { speaker: "Paco", de: "Spricht dein Bruder auch Englisch?", vi: "Anh trai cậu cũng nói tiếng Anh chứ?" },
              { speaker: "Nicole", de: "Ja, er spricht sehr gut Englisch und ein bisschen Spanisch!", vi: "Ừ, anh ấy nói tiếng Anh rất giỏi và nói được một chút tiếng Tây Ban Nha!" }
            ],
            questions: [
              { q: "Bố mẹ của Nicole sống ở đâu?", options: ["Berlin", "München", "Wien (Vienna)", "Mexiko"], correct: 2, explanation: "Nicole nói: 'Sie wohnen in Wien.'" },
              { q: "Lukas là ai và nói được những ngoại ngữ nào?", options: ["Bố Nicole – nói tiếng Pháp", "Anh/em trai Nicole – nói tiếng Anh và một chút tiếng Tây Ban Nha", "Bạn Nicole – nói tiếng Việt", "Ông Nicole – nói tiếng Đức"], correct: 1, explanation: "'mein Bruder Lukas... er spricht sehr gut Englisch und ein bisschen Spanisch!'" }
            ]
          }
        ],
        speaking: [
          { situation: "Giới thiệu ảnh gia đình", de: "Das ist mein Vater / meine Mutter / mein Bruder / meine Schwester.", vi: "Đây là bố / mẹ / anh trai / em gái tôi." },
          { situation: "Hỏi về anh chị em & nơi sống", de: "Hast du Geschwister? Wo wohnt deine Familie?", vi: "Cậu có anh chị em không? Gia đình cậu sống ở đâu?" },
          { situation: "Hỏi về ngôn ngữ", de: "Welche Sprachen sprichst du? – Ich spreche Vietnamesisch und ein bisschen Deutsch.", vi: "Cậu nói những ngôn ngữ nào? – Mình nói tiếng Việt và một chút tiếng Đức." }
        ],
        reading: {
          title: "Meine Familie und unsere Sprachen (Gia đình tôi và các ngôn ngữ)",
          textDe: "Hallo, ich bin Minh! Meine Familie ist nicht sehr groß, aber sehr herzlich. Meine Eltern wohnen in Vietnam. Mein Vater ist Lehrer und meine Mutter ist Ärztin. Ich habe eine Schwester. Sie heißt Lan und studiert in Deutschland. Sie spricht Vietnamesisch, Englisch und schon sehr gut Deutsch. Ich spreche Vietnamesisch, Englisch, Koreanisch und jetzt lerne ich auch ein bisschen Deutsch!",
          textVi: "Xin chào, mình là Minh! Gia đình mình không lớn lắm nhưng rất ấm áp. Bố mẹ mình sống ở Việt Nam. Bố mình là giáo viên còn mẹ mình là bác sĩ. Mình có một em gái. Em ấy tên là Lan và đang học đại học ở Đức. Em ấy nói tiếng Việt, tiếng Anh và tiếng Đức đã rất giỏi rồi. Còn mình nói tiếng Việt, tiếng Anh, tiếng Hàn và bây giờ mình cũng đang học một chút tiếng Đức!",
          questions: [
            { q: "Mẹ của Minh làm nghề gì?", options: ["Lehrerin (giáo viên)", "Journalistin (nhà báo)", "Ärztin (bác sĩ)", "Ingenieurin (kỹ sư)"], correct: 2, explanation: "Đoạn văn viết: 'meine Mutter ist Ärztin.'" },
            { q: "Em gái của Minh đang sống và học ở đâu?", options: ["Vietnam", "Deutschland", "Österreich", "Korea"], correct: 1, explanation: "'Sie heißt Lan und studiert in Deutschland.'" }
          ]
        },
        writing: {
          title: "Viết đoạn ngắn giới thiệu gia đình (Lektion 3)",
          prompt: "Hãy viết 4–5 câu giới thiệu về gia đình bạn (bố mẹ, anh chị em, nơi sống và ngôn ngữ bạn nói):",
          modelDe: "Meine Familie wohnt in Vietnam.\nMein Vater ist Ingenieur und meine Mutter ist Lehrerin.\nIch habe eine Schwester. Sie heißt Mai.\nIch spreche Vietnamesisch, Englisch und ein bisschen Deutsch.",
          modelVi: "Gia đình tôi sống ở Việt Nam.\nBố tôi là kỹ sư và mẹ tôi là giáo viên.\nTôi có một em gái. Em ấy tên là Mai.\nTôi nói tiếng Việt, tiếng Anh và một chút tiếng Đức.",
          fillExercises: [
            { prompt: "Đây là mẹ tôi: Das ist ( ______ ) Mutter.", accepted: ["meine"], hint: "die Mutter → meine" },
            { prompt: "Anh ấy nói tiếng Đức: Er ( _________ ) Deutsch.", accepted: ["spricht"], hint: "sprechen đổi e → i ở ngôi er" },
            { prompt: "Tôi nói một chút tiếng Đức: Ich spreche ein ( _________ ) Deutsch.", accepted: ["bisschen"], hint: "ein bisschen" }
          ]
        }
      }
    }
  }
};
