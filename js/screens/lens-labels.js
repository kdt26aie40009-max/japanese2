(() => {
  const labels = {
    ja:'翻訳・カメラ|カメラ|画像|音声|翻訳|撮影|停止|履歴|この端末に履歴を保存（20件）|地図・方言|候補|場所不明|端末辞書・部分訳（？は未登録）|端末で利用できません。入力欄を使ってください。|看板を写すか日本語を入力してね。直してから単語帳に入れよう！|オフラインでも辞書・復習は使えます。画像・音声・全文翻訳は取得済みの機能のみ。外部地図はオンライン専用。|読み取り中|単語クイズ|日本語を入力|読み上げ|全削除',
    en:'Translate & camera|Camera|Image|Voice|Translate|Capture|Stop|History|Save history on this device (20)|Map & dialects|Candidate|Place unknown|Local dictionary · partial (? unknown)|Unavailable here. Try typing instead.|Scan a sign or type Japanese. Check it before saving!|Dictionary and review work offline. Images, speech and full translation require local resources. External maps need internet.|Reading|Word quiz|Enter Japanese|Listen|Clear all',
    zh:'翻译与相机|相机|图片|语音|翻译|拍照|停止|历史|在此设备保存历史（20条）|地图和方言|候选|地点未知|本地词典·部分翻译（？未知）|不可用，请打字。|拍摄标牌或输入日语，确认后加入单词本吧！|离线可查词和复习。图片、语音和全文翻译需要本地资源。外部地图需要联网。|识别中|单词测验|输入日语|朗读|全部删除',
    ko:'번역·카메라|카메라|이미지|음성|번역|촬영|중지|기록|이 기기에 기록 저장(20개)|지도·방언|후보|장소 미상|기기 사전·부분 번역(? 미등록)|사용할 수 없어요. 직접 입력하세요.|간판을 찍거나 일본어를 입력하고 확인 후 저장해요!|오프라인에서 사전과 복습 가능. 이미지, 음성, 전체 번역은 기기 자료 필요. 외부 지도는 온라인 전용.|인식 중|단어 퀴즈|일본어 입력|듣기|모두 삭제',
    vi:'Dịch và máy ảnh|Máy ảnh|Ảnh|Giọng nói|Dịch|Chụp|Dừng|Lịch sử|Lưu trên thiết bị (20 mục)|Bản đồ và phương ngữ|Gợi ý|Chưa rõ địa điểm|Từ điển máy · dịch một phần (? chưa rõ)|Không khả dụng. Hãy nhập chữ.|Chụp biển hiệu hoặc nhập tiếng Nhật rồi kiểm tra trước khi lưu nhé!|Tra từ và ôn tập ngoại tuyến. Ảnh, giọng nói và dịch toàn văn cần dữ liệu đã tải. Bản đồ ngoài cần mạng.|Đang đọc|Đố từ|Nhập tiếng Nhật|Nghe|Xóa hết',
    ne:'अनुवाद र क्यामेरा|क्यामेरा|तस्बिर|आवाज|अनुवाद|खिच्नुहोस्|रोक्नुहोस्|इतिहास|यही उपकरणमा राख्ने (२०)|नक्सा र बोली|सम्भावना|स्थान अज्ञात|स्थानीय शब्दकोश · आंशिक (? अज्ञात)|उपलब्ध छैन। टाइप गर्नुहोस्।|बोर्ड खिच्नुहोस् वा जापानी लेखेर जाँच गरी राख्नुहोस्।|शब्दकोश र अभ्यास अफलाइन चल्छन्। तस्बिर, आवाज र पूर्ण अनुवादका लागि स्थानीय सामग्री चाहिन्छ। बाहिरी नक्सालाई इन्टरनेट चाहिन्छ।|पढ्दै|शब्द परीक्षा|जापानी लेख्नुहोस्|सुन्नुहोस्|सबै हटाउनुहोस्',
    id:'Terjemahan & kamera|Kamera|Gambar|Suara|Terjemahkan|Ambil|Berhenti|Riwayat|Simpan di perangkat ini (20)|Peta & dialek|Kandidat|Lokasi tidak diketahui|Kamus lokal · sebagian (? tidak dikenal)|Tidak tersedia. Silakan ketik.|Potret papan atau ketik bahasa Jepang. Periksa sebelum menyimpan!|Kamus dan ulasan bisa luring. Gambar, suara dan terjemahan lengkap perlu data lokal. Peta luar perlu internet.|Membaca|Kuis kata|Masukkan bahasa Jepang|Dengarkan|Hapus semua',
    my:'ဘာသာပြန်နှင့် ကင်မရာ|ကင်မရာ|ပုံ|အသံ|ဘာသာပြန်|ရိုက်ရန်|ရပ်ရန်|မှတ်တမ်း|ဤစက်တွင် သိမ်းရန် (၂၀)|မြေပုံနှင့် ဒေသစကား|ဖြစ်နိုင်ခြေ|နေရာမသိပါ|စက်တွင်းအဘိဓာန် · တစ်စိတ်တစ်ပိုင်း (? မသိပါ)|မရနိုင်ပါ။ စာရိုက်ပါ။|ဆိုင်းဘုတ်ကို ရိုက်ပါ သို့မဟုတ် ဂျပန်စာရိုက်ပြီး စစ်ဆေးသိမ်းပါ။|အဘိဓာန်နှင့် ပြန်လေ့ကျင့်ခြင်း အော့ဖ်လိုင်းရသည်။ ပုံ၊ အသံနှင့် စာအပြည့်အတွက် စက်တွင်းဒေတာလိုသည်။ ပြင်ပမြေပုံအတွက် အင်တာနက်လိုသည်။|ဖတ်နေသည်|စကားလုံးမေးခွန်း|ဂျပန်စာရိုက်ပါ|နားထောင်ရန်|အားလုံးဖျက်ရန်'
  };
  IJC.Lens.labels = () => (labels[IJC.i18n.lang] || labels.en).split('|');
  IJC.Lens.packLabel = () => ({
    ja:'ブラウザー提供元から言語パックを取得します。言語の指定のみで、入力内容は送りません。通信量と空き容量をご確認ください。',
    en:'Download a language pack from your browser provider. Only language settings are requested, never your input. Check data and storage space.',
    zh:'从浏览器提供商下载语言包。只请求语言设置，不发送输入内容。请注意流量和存储空间。',
    ko:'브라우저 제공사에서 언어 팩을 받습니다. 언어 설정만 요청하며 입력 내용은 보내지 않습니다. 데이터와 저장 공간을 확인하세요.',
    vi:'Tải gói ngôn ngữ từ nhà cung cấp trình duyệt. Chỉ yêu cầu ngôn ngữ, không gửi nội dung nhập. Kiểm tra mạng và dung lượng.',
    ne:'ब्राउजर प्रदायकबाट भाषा प्याक डाउनलोड गर्नुहोस्। भाषा मात्र अनुरोध गरिन्छ, लेखेको वा बोलेको कुरा पठाइँदैन। डेटा र खाली ठाउँ जाँच्नुहोस्।',
    id:'Unduh paket bahasa dari penyedia browser. Hanya bahasa yang diminta, tanpa mengirim isi masukan. Periksa kuota dan penyimpanan.',
    my:'ဘရောက်ဇာပံ့ပိုးသူထံမှ ဘာသာစကားဖိုင်ကို ရယူပါ။ ဘာသာစကားကိုသာ တောင်းဆိုပြီး စာနှင့်အသံကို မပို့ပါ။ ဒေတာနှင့် နေရာလွတ် စစ်ပါ။'
  })[IJC.i18n.lang];
})();
