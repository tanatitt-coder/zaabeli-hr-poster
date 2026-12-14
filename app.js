/* ==========================================================================
   ZAAB ELI HR Poster Studio — Application Controller
   Built to ZAAB ELI Design System (ID Book 13-02-2025)
   - Locked Official LINE Recruitment QR Code (window.ZAABELI_OFFICIAL_QR)
   - Default Storefront Hero Photo (window.ZAABELI_DEFAULT_HERO)
   - UI Light/Dark Mode (data-theme)
   - Offline-safe localStorage persistence, PNG/JPG export, 300-DPI A4 print
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "zaabeli_hr_poster_studio_v5";
  const LEGACY_KEYS = ["zaabeli_hr_poster_studio_v4", "zaabeli_hr_poster_studio_v3", "zaabeli_hr_poster_studio_v2", "zaabeli_hr_poster_studio_v1"];

  const DEFAULT_STATE = {
    uiTheme: "light", // light | dark
    format: "fb45", // fb45 | fb11 | a4 | story
    mode: "multi", // multi | single
    spotlightJobId: "job-hq-ops",
    brand: {
      orgName: "แซ่บอีลี่ · บริษัท อีซิลี่ จำกัด",
      theme: "zaab-agency", // zaab-agency | zaab-red | zaab-blue | zaab-charcoal
      primaryColor: "#C41E24", // Rich ZAAB ELI Crimson
      accentColor: "#103F6B", // Official ID Book blue-900
      logoDataUrl: "",
      logoPill: true,
      showPattern: true,
      showHero: true,
      heroPreset: "auto", // auto | chef | storefront
      heroDataUrl: "",
    },
    campaign: {
      line1: "เปิดสาขาใหม่",
      line2: "เซ็นทรัลภูเก็ต",
      openingDate: "เปิดช่วงเดือน มีนาคม 2570",
      salaryRange: "17,000 - 28,000",
      salaryUnit: "บาท/เดือน",
      showHighlight: true,
      highlightTitle: "สมัครจาก ภูเก็ต",
      highlightBullets: [
        "เริ่มงานได้ทันที",
        "มาฝึกงานที่กรุงเทพฯ ก่อนเปิดสาขา",
        "*มีที่พักให้ระหว่างฝึกงาน",
        "ฝึกเสร็จ กลับมาทำงานที่ภูเก็ต",
      ].join("\n"),
      step1Label: "อยู่ที่ภูเก็ต",
      step2Label: "ฝึกงานที่กรุงเทพฯ",
      step3Label: "เริ่มงานที่ภูเก็ต",
      step1DataUrl: "",
      step2DataUrl: "",
      step3DataUrl: "",
    },
    content: {
      kicker: "รับสมัครด่วน! · ร่วมทีมแซ่บ",
      headline: "เปิดรับสมัครงาน",
      subheadline: "มาร่วมเป็นส่วนหนึ่งของครอบครัว แซ่บอีลี่ เติบโตไปด้วยกัน",
      showDate: true,
      dateText: "",
      showBenefits: true,
      benefitsText: [
        "ค่าอาหาร",
        "Service Charge",
        "เบี้ยขยัน",
        "โบนัสประจำปี ตามผลประกอบการ",
        "ประกันสังคม",
        "งานเลี้ยงประจำปี",
        "โอกาสเติบโตในสายงาน",
      ].join("\n"),
      phone: "095-950-9113",
      email: "recruit.zaabeli@gmail.com",
      line: "@ZAABELIHR",
      contactNote: "สัมภาษณ์รู้ผลทันที · ติดต่อ จันทร์-เสาร์ 09:00 - 18:00 น.",
      qrLabel: "สแกนสมัครงาน",
    },
    branches: [
      "เซ็นทรัลภูเก็ต",
      "ซีคอนศรีนครินทร์",
      "เมกะบางนา",
      "ดิ เอ็มควอเทียร์",
      "วันแบงค็อก",
      "ลิตเติ้ลวอล์คพรานนก",
      "เซ็นทรัลสีลม",
      "ทรูดิจิทัลพาร์ค",
      "ไอคอนสยาม",
      "เซ็นทรัลเวิลด์",
      "สเปลรังสิต",
      "เซ็นทรัลพระราม 3",
      "เดอะมอลล์บางแค",
      "เซ็นทรัลพระราม 2",
      "เซ็นทรัลปิ่นเกล้า",
      "สำนักงานใหญ่",
      "โรงงานสมุทรปราการ",
      "ทุกสาขา",
    ],
    patterns: [
      {
        id: "pat-ben-store",
        category: "benefits",
        title: "สวัสดิการหน้าร้าน (9 ข้อมาตรฐาน)",
        body: [
          "ค่าอาหารพนักงาน",
          "Service Charge",
          "เบี้ยขยัน",
          "มาทำงานวันนักขัตฤกษ์ ได้ 2แรง",
          "เงินช่วยเหลืองานฌาปนกิจ",
          "ประกันสังคม",
          "กองทุนสำรองเลี้ยงชีพ",
          "แจกของขวัญปีใหม่",
          "โบนัส/ปรับประจำปีตามผลประกอบการ",
        ].join("\n"),
      },
      {
        id: "pat-ben-hq",
        category: "benefits",
        title: "สวัสดิการสำนักงานใหญ่ (Back Office)",
        body: [
          "ประกันสังคม",
          "กองทุนสำรองเลี้ยงชีพ",
          "ค่ารักษาพยาบาลและประกันอุบัติเหตุ",
          "โบนัสตามผลประกอบการ",
          "ปรับเงินเดือนประจำปี",
          "แจกของขวัญปีใหม่",
          "งานเลี้ยงสัมมนาประจำปี",
          "สวัสดิการอื่นๆ",
        ].join("\n"),
      },
      {
        id: "pat-req-store",
        category: "reqs",
        title: "คุณสมบัติมาตรฐาน (พนักงานหน้าร้าน)",
        body: [
          "อายุ 18 - 45 ปี บุคลิกภาพดี ยิ้มแย้ม รักงานบริการ",
          "ไม่จำเป็นต้องมีประสบการณ์ มีพี่เลี้ยงสอนงานให้",
          "สามารถทำงานเป็นกะและวันหยุดเสาร์-อาทิตย์ได้",
          "ขยัน อดทน และทำงานร่วมกับทีมได้",
        ].join("\n"),
      },
      {
        id: "pat-reply-line",
        category: "reply",
        title: "ข้อความตอบรับผู้สมัคร (LINE / Facebook)",
        body: [
          "สวัสดีครับ/ค่ะ ฝ่ายบุคคล แซ่บอีลี่ ยินดีต้อนรับครับ",
          "สนใจสมัครงาน รบกวนแจ้งข้อมูลเบื้องต้นได้เลยครับ:",
          "1. ชื่อ-นามสกุล / ชื่อเล่น",
          "2. อายุ และเบอร์โทรติดต่อกลับ",
          "3. ตำแหน่งและสาขาที่สนใจ",
          "4. ประสบการณ์ทำงานที่ผ่านมา (ถ้ามี)",
        ].join("\n"),
      },
    ],
    jobs: [
      // --- หน้าร้าน แซ่บอีลี่ (เปิดรับจริง ณ 10 ธ.ค. 2569) ---
      {
        id: "job-store-hot",
        group: "store",
        title: "พนักงานครัว (ครัวร้อน)",
        subtitle: "(Hot Kitchen Staff)",
        branch: "9 สาขา (ภูเก็ต, ซีคอนฯ, เมกะฯ, สีลม, รังสิต ฯลฯ)",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน\nทำงานเป็นกะได้",
        salary: "ตามโครงสร้าง + ทิป",
        quota: "23 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        duties:
          "เตรียมวัตถุดิบและปรุงอาหารเมนูครัวร้อนตามสูตรมาตรฐาน แซ่บอีลี่\nควบคุมความสะอาดและสุขอนามัยภายในครัว\nสาขาที่เปิดรับ: ภูเก็ต (7), ซีคอนฯ (6), เมกะฯ (2), สีลม (2), รังสิต (2), พระราม 3 (2), EMQ, ไอคอนสยาม, บางแค",
        requirements:
          "อายุ 18 - 45 ปี มีใจรักในการทำอาหาร\nขยัน อดทน และรักษาความสะอาด\nมีประสบการณ์ครัวไทย-อีสานจะพิจารณาเป็นพิเศษ\nไม่จำเป็นต้องมีประสบการณ์ มีสอนงานให้",
      },
      {
        id: "job-store-service",
        group: "store",
        title: "พนักงานบริการ",
        subtitle: "(Service Staff)",
        branch: "11 สาขา (ภูเก็ต, ซีคอนฯ, เมกะฯ, ไอคอนสยาม, CTW ฯลฯ)",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน\nทำงานเป็นกะได้",
        salary: "ตามโครงสร้าง + SC",
        quota: "19 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        duties:
          "ต้อนรับ แนะนำเมนูอาหาร รับออเดอร์ และเสิร์ฟอาหารด้วยรอยยิ้ม\nดูแลความเรียบร้อยและความสะอาดพื้นที่ให้บริการหน้าร้าน\nสาขาที่เปิดรับ: ภูเก็ต (5), ซีคอนฯ (5), เมกะฯ (2), OBK (2), ไอคอนสยาม (2), EMQ, พรานนก, สีลม, 101, CTW, พระราม 2",
        requirements:
          "อายุ 18 - 40 ปี บุคลิกภาพดี ยิ้มแย้ม รักงานบริการ\nไม่จำเป็นต้องมีประสบการณ์ มีพี่เลี้ยงสอนงานให้\nทำงานวันหยุดเสาร์-อาทิตย์และนักขัตฤกษ์ได้\nสาขาไอคอนสยาม สื่อสารภาษาอังกฤษ/จีนได้พิจารณาพิเศษ",
      },
      {
        id: "job-store-somtum",
        group: "store",
        title: "พนักงานครัว (ครัวส้มตำ)",
        subtitle: "(Somtum Station Staff)",
        branch: "9 สาขา (ภูเก็ต, พรานนก, เมกะฯ, EMQ, CTW ฯลฯ)",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน\nทำงานเป็นกะได้",
        salary: "ตามโครงสร้าง + ทิป",
        quota: "12 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        duties:
          "ปรุงเมนูส้มตำและยำตามสูตรมาตรฐาน แซ่บอีลี่ ให้รสชาติคงที่ทุกจาน\nจัดเตรียมวัตถุดิบสดใหม่และดูแลความสะอาดสถานีครัวส้มตำ\nสาขาที่เปิดรับ: ภูเก็ต (3), พรานนก (2), ซีคอนฯ, เมกะฯ, EMQ, OBK, CTW, รังสิต, ปิ่นเกล้า",
        requirements:
          "อายุ 18 - 45 ปี รักการทำอาหารอีสาน\nคล่องแคล่ว สะอาด และใส่ใจรายละเอียดรสชาติ\nไม่จำเป็นต้องมีประสบการณ์ มีสอนสูตรมาตรฐานร้านให้",
      },
      {
        id: "job-store-asst2",
        group: "store",
        title: "ผู้ช่วยผู้จัดการร้าน ระดับ 2",
        subtitle: "(Assistant Manager)",
        branch: "ภูเก็ต, ซีคอนฯ, เมกะฯ, OBK, พรานนก, 101",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน\nทำงานเป็นกะได้",
        salary: "ตามประสบการณ์",
        quota: "6 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        duties:
          "ช่วยบริหารจัดการงานหน้าร้านและคุมมาตรฐานคุณภาพ QSC & SOP\nดูแลตารางงาน สอนงาน และสนับสนุนทีมพนักงานประจำสาขา\nแก้ปัญหาเฉพาะหน้าและดูแลความพึงพอใจของลูกค้า",
        requirements:
          "มีประสบการณ์งานบริการหรือหัวหน้างานร้านอาหาร 1 ปีขึ้นไป\nมีภาวะผู้นำ สื่อสารดี และทำงานร่วมกับทีมได้\nพร้อมเติบโตสู่ตำแหน่งผู้จัดการสาขาในอนาคต",
      },
      {
        id: "job-store-mt",
        group: "store",
        title: "ผู้จัดการร้านฝึกหัด (MT)",
        subtitle: "(Management Trainee)",
        branch: "ภูเก็ต, ซีคอนฯ, เมกะฯ, EMQ, CTW, บางแค",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน\nทำงานเป็นกะได้",
        salary: "ตามโครงสร้างบริษัท",
        quota: "6 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        duties:
          "เรียนรู้งานบริหารร้านอาหารครบทุกสถานี ทั้งหน้าร้านและครัว\nฝึกวางแผนยอดขาย สต็อกสินค้า และบริหารทีมงานสาขา\nเตรียมความพร้อมสู่ตำแหน่งผู้ช่วย/ผู้จัดการสาขา",
        requirements:
          "วุฒิ ปวส. - ปริญญาตรี ยินดีต้อนรับนักศึกษาจบใหม่\nรักงานบริการ มีความกระตือรือร้นในการเรียนรู้\nมีภาวะผู้นำและพร้อมเติบโตในสายงานร้านอาหาร",
      },
      {
        id: "job-store-rm",
        group: "store",
        title: "ผู้จัดการสาขา",
        subtitle: "(Restaurant Manager)",
        branch: "เซ็นทรัลภูเก็ต (สาขาใหม่), ทรูดิจิทัลพาร์ค",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน\nเวลาทำงานยืดหยุ่น",
        salary: "ตามประสบการณ์",
        quota: "2 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: true,
        duties:
          "บริหารการดำเนินงานภายในสาขาให้ได้มาตรฐาน QSC & SOP\nวางแผนผลักดันยอดขาย ควบคุมต้นทุน (Food Cost & P&L)\nบริหารและพัฒนาศักยภาพทีมงานหน้าร้านและครัว",
        requirements:
          "มีประสบการณ์ผู้จัดการร้านอาหารอย่างน้อย 2 ปีขึ้นไป\nมีภาวะผู้นำ แก้ไขปัญหาเฉพาะหน้าและบริหารทีมได้ดี\nสาขาเซ็นทรัลภูเก็ต สามารถเข้าอบรมที่กรุงเทพฯ ก่อนเปิดสาขาได้",
      },
      {
        id: "job-store-wash",
        group: "store",
        title: "พนักงานครัว (ครัวล้าง)",
        subtitle: "(Steward / Dishwashing)",
        branch: "เซ็นทรัลภูเก็ต, ซีคอนศรีนครินทร์",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน\nทำงานเป็นกะได้",
        salary: "ตามโครงสร้างบริษัท",
        quota: "2 อัตรา",
        type: "พนักงานประจำ",
        urgent: false,
        active: false,
        duties:
          "ดูแลความสะอาดภาชนะ อุปกรณ์ครัว และพื้นที่ล้างจานให้ถูกสุขอนามัย\nจัดเก็บอุปกรณ์ให้เป็นระเบียบพร้อมใช้งานอยู่เสมอ",
        requirements:
          "ไม่จำกัดวุฒิการศึกษา ขยัน อดทน และรักความสะอาด\nสามารถทำงานเป็นกะและร่วมงานกับทีมได้",
      },
      // --- สำนักงานใหญ่ / Back Office ---
      {
        id: "job-hq-ops",
        group: "hq",
        title: "ผู้จัดการฝ่ายปฏิบัติการ",
        subtitle: "(Operation Manager)",
        branch: "กรุงเทพมหานคร และปริมณฑล",
        schedule: "ทำงาน 5 วัน หยุด 2 วัน\nเวลาทำงานยืดหยุ่น",
        salary: "ตามตกลง",
        quota: "1 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: false,
        duties:
          "บริหารการดำเนินงานทุกสาขาให้ได้มาตรฐาน QSC & SOP\nควบคุมต้นทุนและบริหารผลกำไร (P&L)\nวางแผนและผลักดันยอดขายรายสาขา\nบริหารและพัฒนาศักยภาพทีมงาน",
        requirements:
          "ชาย - หญิง อายุ 40 - 50 ปี ปริญญาตรีขึ้นไป\nประสบการณ์ Operation Manager ธุรกิจร้านอาหาร 5 ปีขึ้นไป\nบุคลิกดี ไม่ติดปัญหาเรื่องการเดินทาง\nยืดหยุ่นเรื่องเวลาการทำงาน และมีรถยนต์ส่วนตัว",
      },
      {
        id: "job-hq-area",
        group: "hq",
        title: "ผู้จัดการเขต",
        subtitle: "(Area Manager)",
        branch: "สำนักงานใหญ่ / ดูแลสาขา",
        schedule: "ทำงาน 5 วัน หยุด 2 วัน\nเวลาทำงานยืดหยุ่น",
        salary: "ตามประสบการณ์",
        quota: "2 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: false,
        duties:
          "กำกับดูแลการดำเนินงานและมาตรฐาน QSC ของสาขาในความรับผิดชอบ\nติดตามยอดขาย ต้นทุน และการพัฒนาผู้จัดการสาขา\nสนับสนุนการเปิดสาขาใหม่และการขยายธุรกิจ",
        requirements:
          "ปริญญาตรีขึ้นไป ประสบการณ์ธุรกิจร้านอาหารโดยตรงอย่างน้อย 3 ปี\nมีภาวะผู้นำ สื่อสารชัดเจน และสามารถเดินทางตรวจสาขาได้",
      },
      {
        id: "job-hq-maint",
        group: "hq",
        title: "ช่างซ่อมบำรุง",
        subtitle: "(Maintenance Technician)",
        branch: "สำนักงานใหญ่ / ดูแลสาขา",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน",
        salary: "ตามประสบการณ์",
        quota: "3 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: false,
        duties:
          "ตรวจสอบ ซ่อมแซม และบำรุงรักษาระบบไฟฟ้า ประปา แอร์ และอุปกรณ์ครัวตามสาขา\nดูแลงานซ่อมบำรุงเชิงป้องกัน (PM) ให้ร้านเปิดบริการได้ราบรื่น",
        requirements:
          "ปวช. / ปวส. สาขาช่างไฟฟ้า ช่างกล หรือสาขาที่เกี่ยวข้อง\nมีประสบการณ์งานซ่อมบำรุงร้านอาหารหรืออาคาร\nสามารถเดินทางปฏิบัติงานตามสาขาได้",
      },
      {
        id: "job-hq-mkt",
        group: "hq",
        title: "เจ้าหน้าที่การตลาด / กราฟิก",
        subtitle: "(Senior Marketing & Graphic)",
        branch: "สำนักงานใหญ่",
        schedule: "ทำงาน 5 วัน หยุด 2 วัน",
        salary: "ตามประสบการณ์",
        quota: "1 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: false,
        duties:
          "วางแผนแคมเปญการตลาดดิจิทัล โปรโมชัน และสื่อโซเชียลของแบรนด์\nออกแบบสื่อกราฟิกหน้าร้านและออนไลน์ให้ตรงอัตลักษณ์ แซ่บอีลี่",
        requirements:
          "ประสบการณ์ด้านการตลาดดิจิทัลหรือกราฟิก ระดับอาวุโส\nเข้าใจธุรกิจอาหารและเครื่องดื่ม (F&B) และมีพอร์ตผลงาน",
      },
      {
        id: "job-hq-proj",
        group: "hq",
        title: "เจ้าหน้าที่ประสานงานฝ่ายโครงการ",
        subtitle: "(Project Coordinator)",
        branch: "สำนักงานใหญ่",
        schedule: "ทำงาน 5 วัน หยุด 2 วัน",
        salary: "ตามประสบการณ์",
        quota: "1 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: false,
        duties:
          "ประสานงานเปิดสาขาใหม่และรีโนเวทร้านกับผู้รับเหมา ห้าง และทีมภายใน\nติดตามแผนงาน เอกสาร และกำหนดส่งมอบงานให้ตรงเวลา",
        requirements:
          "ปริญญาตรีทุกสาขา มีความละเอียดรอบคอบและสื่อสารประสานงานดี\nมีประสบการณ์ประสานงานโครงการหรือร้านค้าในห้างพิจารณาพิเศษ",
      },
      {
        id: "job-hq-train",
        group: "hq",
        title: "ผู้จัดการฝึกอบรม",
        subtitle: "(Training Manager)",
        branch: "สำนักงานใหญ่",
        schedule: "ทำงาน 5 วัน หยุด 2 วัน",
        salary: "ตามประสบการณ์",
        quota: "1 อัตรา",
        type: "พนักงานประจำ",
        urgent: false,
        active: false,
        duties:
          "ออกแบบหลักสูตรและจัดอบรมมาตรฐานการบริการและการทำงานของพนักงาน\nประเมินผลและพัฒนาทักษะบุคลากรหน้าร้านและระดับบริหารสาขา",
        requirements:
          "ปริญญาตรีขึ้นไป มีประสบการณ์ด้านฝึกอบรมในธุรกิจร้านอาหารหรือบริการ\nมีทักษะการถ่ายทอดและสื่อสารอย่างมืออาชีพ",
      },
      {
        id: "job-hq-rd",
        group: "hq",
        title: "เชฟพัฒนาสูตรอาหาร (R&D)",
        subtitle: "(R&D Chef)",
        branch: "สำนักงานใหญ่",
        schedule: "ทำงาน 5 วัน หยุด 2 วัน",
        salary: "ตามประสบการณ์",
        quota: "1 อัตรา",
        type: "พนักงานประจำ",
        urgent: false,
        active: false,
        duties:
          "คิดค้นและพัฒนาสูตรเมนูใหม่ รวมถึงเมนูบุฟเฟ่ต์และมาตรฐานรสชาติ\nคำนวณต้นทุนสูตรอาหารและถ่ายทอดสูตรให้ทีมครัวกลาง/สาขา",
        requirements:
          "มีประสบการณ์เชฟและงานพัฒนาสูตรอาหาร (R&D) สามารถทำอาหารแนวบุฟเฟ่ต์ได้\nมีความคิดสร้างสรรค์และเข้าใจมาตรฐานการผลิตอาหารในร้านอาหาร",
      },
      {
        id: "job-hq-wh",
        group: "hq",
        title: "เจ้าหน้าที่ฝ่ายธุรการคลังสินค้า",
        subtitle: "(Warehouse Admin)",
        branch: "โรงงานสมุทรปราการ",
        schedule: "ทำงาน 6 วัน หยุด 1 วัน",
        salary: "ตามประสบการณ์",
        quota: "1 อัตรา",
        type: "พนักงานประจำ",
        urgent: true,
        active: false,
        duties:
          "จัดทำเอกสารรับ-จ่ายสินค้า ตรวจนับสต็อก และบันทึกข้อมูลเข้าระบบ\nประสานงานการจัดส่งวัตถุดิบไปยังสาขาต่างๆ อย่างถูกต้องตรงเวลา",
        requirements:
          "วุฒิ ปวส. - ปริญญาตรี ใช้โปรแกรม Excel และคอมพิวเตอร์ได้ดี\nมีความละเอียดรอบคอบ ซื่อสัตย์ และทำงานประจำโรงงานสมุทรปราการได้",
      },
    ],
  };

  let restoredFromV1 = false;
  let state = loadState();
  const loadedAssets = {
    logoImg: null,
    qrImg: null,
    heroImg: null,
    step1Img: null,
    step2Img: null,
    step3Img: null,
  };

  let renderRaf = null;
  let toastTimer = null;

  /* ---------- DOM References ---------- */
  const el = {
    canvas: document.getElementById("poster-canvas"),
    printImage: document.getElementById("print-image"),
    activeCountPill: document.getElementById("active-count-pill"),
    previewBadge: document.getElementById("preview-badge"),
    previewStatus: document.getElementById("preview-status"),
    modeHint: document.getElementById("mode-hint"),
    singleModePicker: document.getElementById("single-mode-picker"),
    spotlightSelect: document.getElementById("spotlight-select"),
    jobList: document.getElementById("job-list"),
    jobSearch: document.getElementById("job-search"),
    branchDatalist: document.getElementById("branch-datalist"),

    // Quick add
    qaForm: document.getElementById("quick-add-form"),
    qaTitle: document.getElementById("qa-title"),
    qaBranch: document.getElementById("qa-branch"),
    qaSalary: document.getElementById("qa-salary"),
    qaQuota: document.getElementById("qa-quota"),
    qaType: document.getElementById("qa-type"),
    qaUrgent: document.getElementById("qa-urgent"),

    // Content fields
    inpKicker: document.getElementById("inp-kicker"),
    inpHeadline: document.getElementById("inp-headline"),
    inpSubheadline: document.getElementById("inp-subheadline"),
    chkShowDate: document.getElementById("chk-show-date"),
    inpDateText: document.getElementById("inp-date-text"),
    chkShowBenefits: document.getElementById("chk-show-benefits"),
    inpBenefits: document.getElementById("inp-benefits"),
    inpPhone: document.getElementById("inp-phone"),
    inpEmail: document.getElementById("inp-email"),
    inpLine: document.getElementById("inp-line"),
    inpContactNote: document.getElementById("inp-contact-note"),
    inpQrLabel: document.getElementById("inp-qr-label"),

    // Campaign / Grand Opening fields
    inpCampLine1: document.getElementById("inp-camp-line1"),
    inpCampLine2: document.getElementById("inp-camp-line2"),
    inpCampDate: document.getElementById("inp-camp-date"),
    inpCampSalNum: document.getElementById("inp-camp-sal-num"),
    inpCampSalUnit: document.getElementById("inp-camp-sal-unit"),
    chkCampHighlight: document.getElementById("chk-camp-highlight"),
    inpCampHlTitle: document.getElementById("inp-camp-hl-title"),
    inpCampHlBullets: document.getElementById("inp-camp-hl-bullets"),
    inpCampStep1: document.getElementById("inp-camp-step1"),
    inpCampStep2: document.getElementById("inp-camp-step2"),
    inpCampStep3: document.getElementById("inp-camp-step3"),

    // Brand fields
    inpOrgName: document.getElementById("inp-org-name"),
    inpPrimaryColor: document.getElementById("inp-primary-color"),
    inpPrimaryHex: document.getElementById("inp-primary-hex"),
    inpAccentColor: document.getElementById("inp-accent-color"),
    inpAccentHex: document.getElementById("inp-accent-hex"),
    chkBrandPattern: document.getElementById("chk-brand-pattern"),
    chkShowHero: document.getElementById("chk-show-hero"),
    selHeroPreset: document.getElementById("sel-hero-preset"),
    fileLogo: document.getElementById("file-logo"),
    btnRemoveLogo: document.getElementById("btn-remove-logo"),
    chkLogoPill: document.getElementById("chk-logo-pill"),
    fileHero: document.getElementById("file-hero"),
    btnRemoveHero: document.getElementById("btn-remove-hero"),
    fileStep1: document.getElementById("file-step1"),
    fileStep2: document.getElementById("file-step2"),
    fileStep3: document.getElementById("file-step3"),

    // Backup
    inpBranches: document.getElementById("inp-branches"),
    fileImportCsv: document.getElementById("file-import-csv"),
    btnExportJson: document.getElementById("btn-export-json"),
    fileImportJson: document.getElementById("file-import-json"),
    btnResetDemo: document.getElementById("btn-reset-demo"),

    // Patterns / Notes
    patternForm: document.getElementById("pattern-form"),
    patternFormHeading: document.getElementById("pattern-form-heading"),
    patEditId: document.getElementById("pat-edit-id"),
    patTitle: document.getElementById("pat-title"),
    patCat: document.getElementById("pat-cat"),
    patBody: document.getElementById("pat-body"),
    btnPatCancel: document.getElementById("btn-pat-cancel"),
    btnPatSubmit: document.getElementById("btn-pat-submit"),
    patternSearch: document.getElementById("pattern-search"),
    patternList: document.getElementById("pattern-list"),

    // Top Actions
    appShell: document.querySelector(".app-shell"),
    mobActiveBadge: document.getElementById("mob-active-badge"),
    mobBtnCaption: document.getElementById("mob-btn-caption"),
    mobBtnPrint: document.getElementById("mob-btn-print"),
    mobBtnDownload: document.getElementById("mob-btn-download"),
    btnToggleUiTheme: document.getElementById("btn-toggle-ui-theme"),
    btnDownloadPng: document.getElementById("btn-download-png"),
    btnDownloadJpg: document.getElementById("btn-download-jpg"),
    btnPrintA4: document.getElementById("btn-print-a4"),
    btnCopyCaption: document.getElementById("btn-copy-caption"),

    // Edit Modal
    editModal: document.getElementById("edit-modal"),
    editForm: document.getElementById("edit-job-form"),
    editId: document.getElementById("edit-id"),
    editTitle: document.getElementById("edit-title"),
    editSubtitle: document.getElementById("edit-subtitle"),
    editBranch: document.getElementById("edit-branch"),
    editSalary: document.getElementById("edit-salary"),
    editSchedule: document.getElementById("edit-schedule"),
    editQuota: document.getElementById("edit-quota"),
    editType: document.getElementById("edit-type"),
    editUrgent: document.getElementById("edit-urgent"),
    editDuties: document.getElementById("edit-duties"),
    editReqs: document.getElementById("edit-reqs"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    btnCancelModal: document.getElementById("btn-cancel-modal"),

    toast: document.getElementById("toast"),
  };

  /* ---------- Persistence ---------- */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const mergedContent = { ...DEFAULT_STATE.content, ...(parsed.content || {}) };
        // Upgrade placeholder phone cleanly to official HR number
        if (!mergedContent.phone || mergedContent.phone === "08X-XXX-XXXX (ฝ่ายบุคคล)") {
          mergedContent.phone = DEFAULT_STATE.content.phone;
        }
        if (!mergedContent.email) {
          mergedContent.email = DEFAULT_STATE.content.email;
        }
        return {
          ...deepClone(DEFAULT_STATE),
          ...parsed,
          brand: { ...DEFAULT_STATE.brand, ...(parsed.brand || {}) },
          campaign: { ...DEFAULT_STATE.campaign, ...(parsed.campaign || {}) },
          content: mergedContent,
          branches: Array.isArray(parsed.branches) ? parsed.branches : deepClone(DEFAULT_STATE.branches),
          jobs: Array.isArray(parsed.jobs) ? parsed.jobs : deepClone(DEFAULT_STATE.jobs),
          patterns: Array.isArray(parsed.patterns) ? parsed.patterns : deepClone(DEFAULT_STATE.patterns),
        };
      }

      // Preserve user's custom logo & contact info from earlier version while loading real open positions
      for (const oldKey of LEGACY_KEYS) {
        const oldRaw = localStorage.getItem(oldKey);
        if (!oldRaw) continue;
        const old = JSON.parse(oldRaw);
        const migrated = deepClone(DEFAULT_STATE);
        if (old && old.brand && old.brand.logoDataUrl) {
          migrated.brand.logoDataUrl = old.brand.logoDataUrl;
        }
        if (old && old.content) {
          if (old.content.phone && old.content.phone !== "08X-XXX-XXXX (ฝ่ายบุคคล)") {
            migrated.content.phone = old.content.phone;
          }
          if (old.content.line && old.content.line !== "@zaabelihr") {
            migrated.content.line = old.content.line;
          }
          if (old.content.contactNote) {
            migrated.content.contactNote = old.content.contactNote;
          }
        }
        return migrated;
      }

      return deepClone(DEFAULT_STATE);
    } catch (_) {
      return deepClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Storage save warning:", err);
      showToast("พื้นที่จัดเก็บในเบราว์เซอร์เต็ม กรุณาใช้ไฟล์โลโก้หรือภาพขนาดเล็กลง");
    }
  }

  /* ---------- Notice / Toast ---------- */
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 3000);
  }

  /* ---------- Image Loading & Compression ---------- */
  function loadImageFromDataUrl(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  // Auto-trim empty transparent or white padding around uploaded logo images so they render big and crisp
  function trimLogoPadding(img) {
    if (!img || !img.naturalWidth || !img.naturalHeight) return img;
    try {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, w, h).data;

      // Detect whether corners are transparent or white background
      const cornerAlpha = data[3];
      const isWhiteBg = cornerAlpha > 240 && data[0] > 242 && data[1] > 242 && data[2] > 242;

      let minX = w, minY = h, maxX = -1, maxY = -1;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const a = data[i + 3];
          const isEmpty = a < 16 || (isWhiteBg && data[i] > 245 && data[i + 1] > 245 && data[i + 2] > 245);
          if (!isEmpty) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX <= minX || maxY <= minY) return img;
      const cropW = maxX - minX + 1;
      const cropH = maxY - minY + 1;
      // Only crop if there's meaningful wasted padding (>6%)
      if (cropW > w * 0.94 && cropH > h * 0.94) return img;

      const out = document.createElement("canvas");
      out.width = cropW;
      out.height = cropH;
      out.getContext("2d").drawImage(c, minX, minY, cropW, cropH, 0, 0, cropW, cropH);
      return out;
    } catch (_) {
      return img;
    }
  }

  async function syncAssetsFromState() {
    // Official QR Code is permanently locked to window.ZAABELI_OFFICIAL_QR
    const officialQrUrl = window.ZAABELI_OFFICIAL_QR || "";
    const preset = state.brand.heroPreset || "auto";
    const defaultHeroByPreset =
      preset === "chef"
        ? window.ZAABELI_CAMPAIGN_CHEF || window.ZAABELI_DEFAULT_HERO
        : preset === "storefront"
        ? window.ZAABELI_DEFAULT_HERO
        : state.brand.theme === "zaab-campaign"
        ? window.ZAABELI_CAMPAIGN_CHEF || window.ZAABELI_DEFAULT_HERO
        : window.ZAABELI_DEFAULT_HERO;
    const heroSourceUrl = state.brand.heroDataUrl || defaultHeroByPreset || "";

    const camp = state.campaign || {};
    const step1Url = camp.step1DataUrl || window.ZAABELI_CAMPAIGN_STEP1 || "";
    const step2Url = camp.step2DataUrl || window.ZAABELI_CAMPAIGN_STEP2 || "";
    const step3Url = camp.step3DataUrl || window.ZAABELI_CAMPAIGN_STEP3 || "";

    const [rawLogoImg, qrImg, heroImg, step1Img, step2Img, step3Img] = await Promise.all([
      loadImageFromDataUrl(state.brand.logoDataUrl),
      loadImageFromDataUrl(officialQrUrl),
      loadImageFromDataUrl(heroSourceUrl),
      loadImageFromDataUrl(step1Url),
      loadImageFromDataUrl(step2Url),
      loadImageFromDataUrl(step3Url),
    ]);

    loadedAssets.logoImg = rawLogoImg ? trimLogoPadding(rawLogoImg) : null;
    loadedAssets.qrImg = qrImg;
    loadedAssets.heroImg = heroImg;
    loadedAssets.step1Img = step1Img;
    loadedAssets.step2Img = step2Img;
    loadedAssets.step3Img = step3Img;

    el.btnRemoveLogo.classList.toggle("hidden", !state.brand.logoDataUrl);
    el.btnRemoveHero.classList.toggle("hidden", !state.brand.heroDataUrl);
    scheduleRender();
  }

  function compressImageFile(file, maxDim, preserveAlpha) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("ไฟล์รูปภาพไม่ถูกต้อง"));
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const off = document.createElement("canvas");
          off.width = w;
          off.height = h;
          const octx = off.getContext("2d");
          octx.drawImage(img, 0, 0, w, h);
          const mime = preserveAlpha ? "image/png" : "image/jpeg";
          const dataUrl = preserveAlpha ? off.toDataURL(mime) : off.toDataURL(mime, 0.85);
          resolve(dataUrl);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- Canvas Render Scheduling ---------- */
  function scheduleRender() {
    if (renderRaf) cancelAnimationFrame(renderRaf);
    renderRaf = requestAnimationFrame(() => {
      renderRaf = null;
      PosterEngine.renderPoster(el.canvas, state, loadedAssets, {
        format: state.format,
        scale: 1,
      });
      updatePreviewMeta();
    });
  }

  function updatePreviewMeta() {
    const fmt = PosterEngine.FORMATS[state.format] || PosterEngine.FORMATS.fb45;
    const outW = fmt.width * fmt.exportScale;
    const outH = fmt.height * fmt.exportScale;
    el.previewBadge.textContent = `${fmt.label} · ${outW} × ${outH} px`;

    const activeCount = state.jobs.filter((j) => j.active).length;
    el.activeCountPill.textContent = String(activeCount);
    if (el.mobActiveBadge) el.mobActiveBadge.textContent = String(activeCount);

    if (state.mode === "single") {
      const spot =
        state.jobs.find((j) => j.id === state.spotlightJobId) ||
        state.jobs.find((j) => j.active) ||
        state.jobs[0];
      el.previewStatus.textContent = spot ? `โหมดแยกตำแหน่งเดี่ยว: ${spot.title}` : "ยังไม่มีตำแหน่ง";
    } else {
      el.previewStatus.textContent = `กำลังแสดง ${activeCount} ตำแหน่ง (จากคลัง ${state.jobs.length})`;
    }
  }

  /* ---------- UI Sync ---------- */
  function applyUiTheme() {
    document.documentElement.setAttribute("data-theme", state.uiTheme === "dark" ? "dark" : "light");
  }

  function syncFormInputs() {
    applyUiTheme();

    document.querySelectorAll(".format-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.format === state.format);
    });

    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });

    const isSingle = state.mode === "single";
    el.singleModePicker.classList.toggle("hidden", !isSingle);
    el.modeHint.textContent = isSingle ? "เน้นรายละเอียด 1 ตำแหน่งเต็มแผ่น" : "แสดงทุกตำแหน่งที่ติ๊กเลือก";

    // Content fields
    el.inpKicker.value = state.content.kicker || "";
    el.inpHeadline.value = state.content.headline || "";
    el.inpSubheadline.value = state.content.subheadline || "";
    el.chkShowDate.checked = Boolean(state.content.showDate);
    el.inpDateText.value = state.content.dateText || "";
    el.chkShowBenefits.checked = Boolean(state.content.showBenefits);
    el.inpBenefits.value = state.content.benefitsText || "";
    el.inpPhone.value = state.content.phone || "";
    if (el.inpEmail) el.inpEmail.value = state.content.email || "";
    el.inpLine.value = state.content.line || "";
    el.inpContactNote.value = state.content.contactNote || "";
    el.inpQrLabel.value = state.content.qrLabel || "";

    // Campaign fields
    const camp = state.campaign || DEFAULT_STATE.campaign;
    if (el.inpCampLine1) el.inpCampLine1.value = camp.line1 || "";
    if (el.inpCampLine2) el.inpCampLine2.value = camp.line2 || "";
    if (el.inpCampDate) el.inpCampDate.value = camp.openingDate || "";
    if (el.inpCampSalNum) el.inpCampSalNum.value = camp.salaryRange || "";
    if (el.inpCampSalUnit) el.inpCampSalUnit.value = camp.salaryUnit || "";
    if (el.chkCampHighlight) el.chkCampHighlight.checked = camp.showHighlight !== false;
    if (el.inpCampHlTitle) el.inpCampHlTitle.value = camp.highlightTitle || "";
    if (el.inpCampHlBullets) el.inpCampHlBullets.value = camp.highlightBullets || "";
    if (el.inpCampStep1) el.inpCampStep1.value = camp.step1Label || "";
    if (el.inpCampStep2) el.inpCampStep2.value = camp.step2Label || "";
    if (el.inpCampStep3) el.inpCampStep3.value = camp.step3Label || "";

    // Brand fields
    el.inpOrgName.value = state.brand.orgName || "";
    el.inpPrimaryColor.value = state.brand.primaryColor || "#DB4E3A";
    el.inpPrimaryHex.value = (state.brand.primaryColor || "#DB4E3A").toUpperCase();
    el.inpAccentColor.value = state.brand.accentColor || "#103F6B";
    el.inpAccentHex.value = (state.brand.accentColor || "#103F6B").toUpperCase();
    el.chkLogoPill.checked = Boolean(state.brand.logoPill);
    el.chkBrandPattern.checked = state.brand.showPattern !== false;
    el.chkShowHero.checked = state.brand.showHero !== false;
    if (el.selHeroPreset) el.selHeroPreset.value = state.brand.heroPreset || "auto";

    document.querySelectorAll(".theme-option, .quick-theme-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === state.brand.theme);
    });

    el.inpBranches.value = (state.branches || []).join("\n");
    renderBranchDatalist();
    renderSpotlightDropdown();
    renderJobList();
    renderPatternList();
  }

  function renderBranchDatalist() {
    el.branchDatalist.innerHTML = "";
    const unique = Array.from(new Set((state.branches || []).map((b) => b.trim()).filter(Boolean)));
    unique.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      el.branchDatalist.appendChild(opt);
    });
  }

  function renderSpotlightDropdown() {
    el.spotlightSelect.innerHTML = "";
    if (state.jobs.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "— ยังไม่มีตำแหน่งในคลัง —";
      el.spotlightSelect.appendChild(opt);
      return;
    }

    const exists = state.jobs.some((j) => j.id === state.spotlightJobId);
    if (!exists) {
      state.spotlightJobId = (state.jobs.find((j) => j.active) || state.jobs[0]).id;
    }

    state.jobs.forEach((job) => {
      const opt = document.createElement("option");
      opt.value = job.id;
      const prefix = job.urgent ? "[รับด่วน] " : "";
      const branch = job.branch ? ` (${job.branch})` : "";
      opt.textContent = `${prefix}${job.title}${branch}`;
      opt.selected = job.id === state.spotlightJobId;
      el.spotlightSelect.appendChild(opt);
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderJobList() {
    const query = (el.jobSearch.value || "").trim().toLowerCase();
    const filtered = state.jobs.filter((job) => {
      if (!query) return true;
      return (
        (job.title || "").toLowerCase().includes(query) ||
        (job.branch || "").toLowerCase().includes(query) ||
        (job.salary || "").toLowerCase().includes(query)
      );
    });

    if (filtered.length === 0) {
      el.jobList.innerHTML = `<div class="empty-list">${
        state.jobs.length === 0
          ? "ยังไม่มีตำแหน่งในคลัง เพิ่มตำแหน่งใหม่ด้านบนได้เลย"
          : "ไม่พบตำแหน่งที่ค้นหา"
      }</div>`;
      return;
    }

    el.jobList.innerHTML = filtered
      .map((job) => {
        const isSpot = state.mode === "single" && job.id === state.spotlightJobId;
        const idx = state.jobs.findIndex((j) => j.id === job.id);
        return `
          <div class="job-item ${job.active ? "active" : ""} ${isSpot ? "spotlight-selected" : ""}" data-id="${escapeHtml(job.id)}">
            <input
              type="checkbox"
              class="job-toggle"
              data-action="toggle"
              ${job.active ? "checked" : ""}
              title="ติ๊กเพื่อแสดงหรือซ่อนตำแหน่งนี้บนภาพ"
            />
            <div class="job-body" data-action="select-or-edit">
              <div class="job-title-row">
                <span class="job-title">${escapeHtml(job.title)}</span>
                ${job.urgent ? `<span class="badge-urgent">รับด่วน</span>` : ""}
                ${job.type ? `<span class="badge-type">${escapeHtml(job.type)}</span>` : ""}
              </div>
              <div class="job-meta">
                ${job.branch ? `<span>สาขา: ${escapeHtml(job.branch)}</span>` : ""}
                ${job.salary ? `<span class="job-salary">${escapeHtml(job.salary)}</span>` : ""}
                ${job.quota ? `<span>รับ ${escapeHtml(job.quota)}</span>` : ""}
              </div>
            </div>
            <div class="job-actions">
              <button class="icon-btn urgent-toggle-btn ${job.urgent ? "is-urgent" : ""}" data-action="urgent" type="button" title="สลับป้ายรับด่วน">ด่วน</button>
              <button class="icon-btn" data-action="up" type="button" title="เลื่อนขึ้น" ${idx === 0 ? "disabled" : ""}>↑</button>
              <button class="icon-btn" data-action="down" type="button" title="เลื่อนลง" ${idx === state.jobs.length - 1 ? "disabled" : ""}>↓</button>
              <button class="icon-btn" data-action="edit" type="button" title="แก้ไขรายละเอียด">แก้</button>
              <button class="icon-btn danger" data-action="delete" type="button" title="ลบออกจากคลัง">ลบ</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* ---------- Reusable Patterns / Notes Library ---------- */
  const PATTERN_CAT_LABELS = {
    benefits: "สวัสดิการ",
    duties: "หน้าที่หลัก",
    reqs: "คุณสมบัติ",
    reply: "ข้อความ / อื่นๆ",
  };

  function renderPatternList() {
    if (!el.patternList) return;
    const q = (el.patternSearch ? el.patternSearch.value : "").trim().toLowerCase();
    const list = (state.patterns || []).filter((p) => {
      if (!q) return true;
      return (p.title || "").toLowerCase().includes(q) || (p.body || "").toLowerCase().includes(q);
    });

    if (list.length === 0) {
      el.patternList.innerHTML = `<div class="empty-list">ยังไม่มีโน้ตหรือแพทเทิร์นที่ค้นหา</div>`;
      return;
    }

    el.patternList.innerHTML = list
      .map((p) => {
        const catLabel = PATTERN_CAT_LABELS[p.category] || "ข้อความ / อื่นๆ";
        const canApplyBenefits = p.category === "benefits";
        const canApplySpotlight = p.category === "duties" || p.category === "reqs";
        return `
          <div class="pattern-card" data-id="${escapeHtml(p.id)}">
            <div class="pattern-card-top">
              <div class="pattern-title-wrap">
                <span class="pattern-title">${escapeHtml(p.title)}</span>
                <span class="badge-type">${escapeHtml(catLabel)}</span>
              </div>
              <div class="pattern-actions-right">
                <button class="icon-btn" data-pat-action="edit" type="button" title="แก้ไขแพทเทิร์น">แก้</button>
                <button class="icon-btn danger" data-pat-action="delete" type="button" title="ลบแพทเทิร์น">ลบ</button>
              </div>
            </div>
            <pre class="pattern-body">${escapeHtml(p.body)}</pre>
            <div class="pattern-actions">
              <div class="pattern-actions-left">
                <button class="btn btn-secondary btn-sm" data-pat-action="copy" type="button">คัดลอก</button>
                ${
                  canApplyBenefits
                    ? `<button class="btn btn-primary btn-sm" data-pat-action="apply-benefits" type="button">ใส่สวัสดิการบนภาพ</button>`
                    : ""
                }
                ${
                  canApplySpotlight
                    ? `<button class="btn btn-ghost btn-sm" data-pat-action="apply-job" type="button">ใส่ตำแหน่งที่เลือกอยู่</button>`
                    : ""
                }
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function resetPatternForm() {
    el.patEditId.value = "";
    el.patTitle.value = "";
    el.patBody.value = "";
    el.patternFormHeading.textContent = "เพิ่มโน้ต / แพทเทิร์นที่ใช้บ่อย";
    el.btnPatSubmit.textContent = "บันทึกแพทเทิร์น";
    el.btnPatCancel.classList.add("hidden");
  }

  function savePatternForm(e) {
    e.preventDefault();
    const title = el.patTitle.value.trim();
    const body = el.patBody.value.trim();
    const category = el.patCat.value;
    if (!title || !body) return;

    if (!Array.isArray(state.patterns)) state.patterns = [];
    const editId = el.patEditId.value;

    if (editId) {
      const target = state.patterns.find((p) => p.id === editId);
      if (target) {
        target.title = title;
        target.category = category;
        target.body = body;
      }
      showToast(`อัปเดตแพทเทิร์น "${title}" เรียบร้อยแล้ว`);
    } else {
      state.patterns.unshift({
        id: "pat-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        title,
        category,
        body,
      });
      showToast(`บันทึกแพทเทิร์น "${title}" เรียบร้อยแล้ว`);
    }

    resetPatternForm();
    saveState();
    renderPatternList();
  }

  async function copyPlainText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("Fallback");
      }
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(successMsg);
  }

  /* ---------- Job Actions ---------- */
  function addJobFromQuickForm(e) {
    e.preventDefault();
    const title = el.qaTitle.value.trim();
    if (!title) return;

    const branch = el.qaBranch.value.trim();
    const newJob = {
      id: "job-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      title,
      branch,
      salary: el.qaSalary.value.trim(),
      quota: el.qaQuota.value.trim(),
      type: el.qaType.value,
      urgent: el.qaUrgent.checked,
      active: true,
      requirements: "",
    };

    state.jobs.unshift(newJob);
    state.spotlightJobId = newJob.id;

    if (branch && !state.branches.includes(branch)) {
      state.branches.push(branch);
      el.inpBranches.value = state.branches.join("\n");
      renderBranchDatalist();
    }

    el.qaForm.reset();
    el.qaTitle.focus();

    saveState();
    renderSpotlightDropdown();
    renderJobList();
    scheduleRender();
    showToast(`เพิ่มตำแหน่ง "${title}" เรียบร้อยแล้ว`);
  }

  function openEditModal(jobId) {
    const job = state.jobs.find((j) => j.id === jobId);
    if (!job) return;
    el.editId.value = job.id;
    el.editTitle.value = job.title || "";
    el.editSubtitle.value = job.subtitle || "";
    el.editBranch.value = job.branch || "";
    el.editSalary.value = job.salary || "";
    el.editSchedule.value = job.schedule || "";
    el.editQuota.value = job.quota || "";
    el.editType.value = job.type || "";
    el.editUrgent.checked = Boolean(job.urgent);
    el.editDuties.value = job.duties || "";
    el.editReqs.value = job.requirements || "";
    el.editModal.classList.remove("hidden");
    el.editTitle.focus();
  }

  function closeEditModal() {
    el.editModal.classList.add("hidden");
  }

  function saveEditModal(e) {
    e.preventDefault();
    const id = el.editId.value;
    const job = state.jobs.find((j) => j.id === id);
    if (!job) return;

    job.title = el.editTitle.value.trim() || job.title;
    job.subtitle = el.editSubtitle.value.trim();
    job.branch = el.editBranch.value.trim();
    job.salary = el.editSalary.value.trim();
    job.schedule = el.editSchedule.value.trim();
    job.quota = el.editQuota.value.trim();
    job.type = el.editType.value;
    job.urgent = el.editUrgent.checked;
    job.duties = el.editDuties.value.trim();
    job.requirements = el.editReqs.value.trim();

    closeEditModal();
    saveState();
    renderSpotlightDropdown();
    renderJobList();
    scheduleRender();
    showToast("บันทึกการแก้ไขตำแหน่งเรียบร้อยแล้ว");
  }

  /* ---------- Exports: PNG, JPG, A4 Print, FB Caption ---------- */
  function buildFilename(ext, formatId) {
    const fmt = PosterEngine.FORMATS[formatId] || PosterEngine.FORMATS.fb45;
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const modeTag = state.mode === "single" ? "Single" : "Jobs";
    return `ZaabEli_Hiring_${yyyy}-${mm}-${dd}_${modeTag}_${fmt.fileSuffix}.${ext}`;
  }

  function exportImage(mime, ext) {
    const fmt = PosterEngine.FORMATS[state.format] || PosterEngine.FORMATS.fb45;
    const offscreen = document.createElement("canvas");
    PosterEngine.renderPoster(offscreen, state, loadedAssets, {
      format: state.format,
      scale: fmt.exportScale,
    });

    const dataUrl = mime === "image/jpeg" ? offscreen.toDataURL(mime, 0.94) : offscreen.toDataURL(mime);
    const link = document.createElement("a");
    link.download = buildFilename(ext, state.format);
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`ดาวน์โหลดไฟล์ ${ext.toUpperCase()} เรียบร้อยแล้ว`);
  }

  function printA4() {
    showToast("กำลังเตรียมภาพขนาด A4 ความละเอียด 300 DPI สำหรับพิมพ์");
    const offscreen = document.createElement("canvas");
    PosterEngine.renderPoster(offscreen, state, loadedAssets, {
      format: "a4",
      scale: PosterEngine.FORMATS.a4.exportScale,
    });
    const dataUrl = offscreen.toDataURL("image/png");
    el.printImage.onload = () => {
      setTimeout(() => {
        window.print();
      }, 120);
    };
    el.printImage.src = dataUrl;
  }

  function buildFacebookCaption() {
    const org = state.brand.orgName || "แซ่บอีลี่ (ZAAB ELI)";
    const headline = state.content.headline || "เปิดรับสมัครงาน";
    const sub = state.content.subheadline || "";
    const benefits = (state.content.benefitsText || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const lines = [];
    lines.push(`${headline} — ${org}`);
    if (sub) lines.push(sub);
    lines.push("");

    if (state.mode === "single") {
      const job =
        state.jobs.find((j) => j.id === state.spotlightJobId) ||
        state.jobs.find((j) => j.active) ||
        state.jobs[0];
      if (job) {
        lines.push(`${job.urgent ? "[รับด่วน] " : ""}ตำแหน่ง: ${job.title}`);
        if (job.branch) lines.push(`สาขา: ${job.branch}`);
        if (job.salary) lines.push(`รายได้: ${job.salary}`);
        if (job.quota) lines.push(`จำนวนที่รับ: ${job.quota}`);
        if (job.type) lines.push(`ประเภท: ${job.type}`);
        const reqs = (job.requirements || "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        if (reqs.length) {
          lines.push("");
          lines.push("คุณสมบัติ:");
          reqs.forEach((r) => lines.push(`- ${r}`));
        }
      }
    } else {
      const activeJobs = state.jobs.filter((j) => j.active);
      lines.push("ตำแหน่งที่เปิดรับสมัครล่าสุด:");
      activeJobs.forEach((job) => {
        const urgentTag = job.urgent ? "[รับด่วน] " : "- ";
        const parts = [job.title];
        if (job.branch) parts.push(`สาขา ${job.branch}`);
        if (job.salary) parts.push(`รายได้ ${job.salary}`);
        if (job.quota) parts.push(`(${job.quota})`);
        lines.push(`${urgentTag}${parts.join(" | ")}`);
      });
    }

    if (state.content.showBenefits && benefits.length) {
      lines.push("");
      lines.push("สวัสดิการพนักงาน:");
      benefits.forEach((b) => lines.push(`- ${b}`));
    }

    lines.push("");
    lines.push("สนใจสมัครงาน / สอบถามฝ่ายบุคคล:");
    if (state.content.phone) lines.push(`โทร: ${state.content.phone}`);
    if (state.content.line) lines.push(`LINE: ${state.content.line} (หรือสแกน QR Code ในภาพ)`);
    if (state.content.contactNote) lines.push(state.content.contactNote);
    lines.push("");
    lines.push("#แซ่บอีลี่ #ZAABELI #สมัครงาน #หางาน #รับสมัครงาน");

    return lines.join("\n");
  }

  async function copyFacebookCaption() {
    const caption = buildFacebookCaption();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(caption);
      } else {
        throw new Error("Fallback copy");
      }
      showToast("คัดลอกข้อความโพสต์ Facebook เรียบร้อยแล้ว");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = caption;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("คัดลอกข้อความโพสต์ Facebook เรียบร้อยแล้ว");
    }
  }

  /* ---------- HR Center Requisition CSV Importer ---------- */
  function parseCsvRows(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"' && text[i + 1] === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell.trim());
        cell = "";
      } else if (ch === "\n") {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = "";
      } else if (ch !== "\r") {
        cell += ch;
      }
    }
    if (cell.length > 0 || row.length > 0) {
      row.push(cell.trim());
      rows.push(row);
    }
    return rows;
  }

  function importHrCenterCsv(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const rows = parseCsvRows(String(reader.result || ""));
        const headerIdx = rows.findIndex(
          (r) => r.includes("เลขที่ใบขอ") && r.includes("ชื่อตำแหน่ง") && r.includes("สถานะ")
        );
        if (headerIdx === -1) {
          showToast("ไม่พบตารางใบขอเปิดรับคนในไฟล์ CSV นี้");
          return;
        }

        const header = rows[headerIdx];
        const col = (name) => header.indexOf(name);
        const iBrand = col("แบรนด์");
        const iBranch = col("ชื่อสาขา");
        const iTitle = col("ชื่อตำแหน่ง");
        const iStation = col("สถานีงาน");
        const iUrgent = col("ความเร่งด่วน");
        const iStatus = col("สถานะ");
        const iGap = col("ยังขาด (คน)");
        const iReq = col("จำนวนขอ (คน)");

        const grouped = new Map();
        const branchSet = new Set(state.branches || []);

        for (let r = headerIdx + 1; r < rows.length; r++) {
          const line = rows[r];
          if (!line || line.length < 6) continue;
          const status = (line[iStatus] || "").trim();
          if (status !== "เปิดรับสมัครอยู่") continue;

          const brand = (line[iBrand] || "").trim();
          // Keep only แซ่บอีลี่ and Back Office (skip unrelated brands)
          if (brand && !brand.includes("แซ่บอีลี่") && brand !== "Back Office") continue;

          const branch = (line[iBranch] || "").trim();
          const rawTitle = (line[iTitle] || "").trim();
          const station = iStation >= 0 ? (line[iStation] || "").trim() : "";
          const urgent = (line[iUrgent] || "").includes("ด่วน");
          const gap = parseInt(line[iGap] || line[iReq] || "1", 10) || 1;

          if (!rawTitle) continue;
          if (branch) branchSet.add(branch);

          const groupKey = brand === "Back Office" ? "hq" : "store";
          const displayTitle = station ? `${rawTitle} (${station})` : rawTitle;
          const mapKey = `${groupKey}::${displayTitle}`;

          if (!grouped.has(mapKey)) {
            grouped.set(mapKey, {
              group: groupKey,
              title: displayTitle,
              branches: new Map(),
              total: 0,
              urgent: false,
            });
          }
          const entry = grouped.get(mapKey);
          entry.total += gap;
          if (urgent) entry.urgent = true;
          if (branch) {
            entry.branches.set(branch, (entry.branches.get(branch) || 0) + gap);
          }
        }

        if (grouped.size === 0) {
          showToast("ไม่พบรายการสถานะ 'เปิดรับสมัครอยู่' ในไฟล์ CSV");
          return;
        }

        const importedJobs = Array.from(grouped.values())
          .sort((a, b) => b.total - a.total)
          .map((item, idx) => {
            const branchNames = Array.from(item.branches.keys());
            const branchSummary =
              branchNames.length <= 3
                ? branchNames.join(", ")
                : `${branchNames.length} สาขา (${branchNames.slice(0, 3).join(", ")} ฯลฯ)`;
            const branchDetail = Array.from(item.branches.entries())
              .map(([b, n]) => `${b} (${n})`)
              .join(", ");
            return {
              id: `csv-${Date.now().toString(36)}-${idx}`,
              group: item.group,
              title: item.title,
              branch: branchSummary,
              salary: "ตามโครงสร้างบริษัท",
              quota: `${item.total} อัตรา`,
              type: "พนักงานประจำ",
              urgent: item.urgent,
              active: item.group === "store" && idx < 6,
              requirements: `สาขาที่เปิดรับ: ${branchDetail}`,
            };
          });

        state.jobs = importedJobs;
        state.branches = Array.from(branchSet);
        state.spotlightJobId = importedJobs[0].id;
        saveState();
        syncFormInputs();
        scheduleRender();
        showToast(`นำเข้า ${importedJobs.length} ตำแหน่งที่เปิดรับอยู่จาก CSV เรียบร้อยแล้ว`);
      } catch (_) {
        showToast("ไม่สามารถอ่านไฟล์ CSV ได้ กรุณาตรวจสอบไฟล์อีกครั้ง");
      }
    };
    reader.readAsText(file, "UTF-8");
  }

  /* ---------- Backup JSON Import/Export ---------- */
  function exportJsonBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const today = new Date().toISOString().slice(0, 10);
    link.download = `ZaabEli_HR_Poster_Preset_${today}.json`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("ส่งออกไฟล์ตั้งค่า (.json) เรียบร้อยแล้ว");
  }

  function importJsonBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.jobs)) {
          throw new Error("Invalid format");
        }
        state = {
          ...deepClone(DEFAULT_STATE),
          ...parsed,
          brand: { ...DEFAULT_STATE.brand, ...(parsed.brand || {}) },
          content: { ...DEFAULT_STATE.content, ...(parsed.content || {}) },
        };
        // Never allow imported files to replace locked official QR
        delete state.brand.qrDataUrl;
        saveState();
        syncFormInputs();
        await syncAssetsFromState();
        showToast("นำเข้าไฟล์ตั้งค่าและคลังตำแหน่งเรียบร้อยแล้ว");
      } catch (_) {
        showToast("ไฟล์ตั้งค่าไม่ถูกต้อง กรุณาเลือกไฟล์ .json ที่ส่งออกจากระบบนี้");
      }
    };
    reader.readAsText(file);
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    // UI Light/Dark Mode Toggle
    el.btnToggleUiTheme.addEventListener("click", () => {
      state.uiTheme = state.uiTheme === "dark" ? "light" : "dark";
      saveState();
      applyUiTheme();
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach((b) => {
          const active = b.dataset.tab === tab;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `tab-${tab}`);
        });
      });
    });

    // Format Switcher
    document.querySelectorAll(".format-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.format = btn.dataset.format;
        saveState();
        syncFormInputs();
        scheduleRender();
      });
    });

    // Mode Switcher
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        saveState();
        syncFormInputs();
        scheduleRender();
      });
    });

    el.spotlightSelect.addEventListener("change", () => {
      state.spotlightJobId = el.spotlightSelect.value;
      saveState();
      renderJobList();
      scheduleRender();
    });

    // Quick Add
    el.qaForm.addEventListener("submit", addJobFromQuickForm);

    // Search & Group Preset buttons
    el.jobSearch.addEventListener("input", renderJobList);

    const selectByGroup = (groupName, label) => {
      let count = 0;
      state.jobs.forEach((j) => {
        const match = (j.group || "store") === groupName;
        j.active = match;
        if (match) count++;
      });
      saveState();
      renderJobList();
      scheduleRender();
      showToast(`เลือกแสดงกลุ่ม "${label}" (${count} ตำแหน่ง)`);
    };

    document.getElementById("btn-preset-store").addEventListener("click", () => {
      // Select top 6 active storefront roles cleanly for balanced poster
      let chosen = 0;
      state.jobs.forEach((j) => {
        if ((j.group || "store") === "store" && chosen < 6) {
          j.active = true;
          chosen++;
        } else {
          j.active = false;
        }
      });
      saveState();
      renderJobList();
      scheduleRender();
      showToast(`เลือกแสดงตำแหน่งหน้าร้าน แซ่บอีลี่ (${chosen} ตำแหน่งหลัก)`);
    });

    const btnPhuket = document.getElementById("btn-preset-phuket");
    if (btnPhuket) {
      btnPhuket.addEventListener("click", async () => {
        const phuketIds = new Set(["job-store-rm", "job-store-asst2", "job-store-hot", "job-store-service"]);
        state.jobs.forEach((j) => {
          j.active = phuketIds.has(j.id);
        });
        state.mode = "multi";
        state.brand.theme = "zaab-campaign";
        saveState();
        syncFormInputs();
        await syncAssetsFromState();
        showToast("สลับเป็นโปสเตอร์แคมเปญ เปิดสาขาใหม่ เซ็นทรัลภูเก็ต เรียบร้อยแล้ว");
      });
    }

    document.getElementById("btn-preset-hq").addEventListener("click", () => selectByGroup("hq", "สำนักงานใหญ่"));

    document.getElementById("btn-select-urgent").addEventListener("click", () => {
      state.jobs.forEach((j) => (j.active = Boolean(j.urgent)));
      saveState();
      renderJobList();
      scheduleRender();
    });

    document.getElementById("btn-clear-all").addEventListener("click", () => {
      state.jobs.forEach((j) => (j.active = false));
      saveState();
      renderJobList();
      scheduleRender();
    });

    // Job list delegation
    el.jobList.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const item = target.closest(".job-item");
      if (!item) return;
      const id = item.dataset.id;
      const idx = state.jobs.findIndex((j) => j.id === id);
      if (idx === -1) return;

      const action = target.dataset.action;

      if (action === "toggle") {
        state.jobs[idx].active = target.checked;
        saveState();
        renderJobList();
        scheduleRender();
      } else if (action === "urgent") {
        state.jobs[idx].urgent = !state.jobs[idx].urgent;
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
      } else if (action === "up" && idx > 0) {
        const tmp = state.jobs[idx - 1];
        state.jobs[idx - 1] = state.jobs[idx];
        state.jobs[idx] = tmp;
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
      } else if (action === "down" && idx < state.jobs.length - 1) {
        const tmp = state.jobs[idx + 1];
        state.jobs[idx + 1] = state.jobs[idx];
        state.jobs[idx] = tmp;
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
      } else if (action === "edit") {
        openEditModal(id);
      } else if (action === "select-or-edit") {
        if (state.mode === "single") {
          state.spotlightJobId = id;
          saveState();
          renderSpotlightDropdown();
          renderJobList();
          scheduleRender();
        } else {
          openEditModal(id);
        }
      } else if (action === "delete") {
        const removed = state.jobs[idx].title;
        state.jobs.splice(idx, 1);
        saveState();
        renderSpotlightDropdown();
        renderJobList();
        scheduleRender();
        showToast(`ลบตำแหน่ง "${removed}" เรียบร้อยแล้ว`);
      }
    });

    // Live Content inputs
    const bindContentInput = (node, key, isCheckbox = false) => {
      node.addEventListener(isCheckbox ? "change" : "input", () => {
        state.content[key] = isCheckbox ? node.checked : node.value;
        saveState();
        scheduleRender();
      });
    };
    bindContentInput(el.inpKicker, "kicker");
    bindContentInput(el.inpHeadline, "headline");
    bindContentInput(el.inpSubheadline, "subheadline");
    bindContentInput(el.chkShowDate, "showDate", true);
    bindContentInput(el.inpDateText, "dateText");
    bindContentInput(el.chkShowBenefits, "showBenefits", true);
    bindContentInput(el.inpBenefits, "benefitsText");
    bindContentInput(el.inpPhone, "phone");
    if (el.inpEmail) bindContentInput(el.inpEmail, "email");
    bindContentInput(el.inpLine, "line");
    bindContentInput(el.inpContactNote, "contactNote");
    bindContentInput(el.inpQrLabel, "qrLabel");

    // Live Campaign inputs
    const bindCampaignInput = (node, key, isCheckbox = false) => {
      if (!node) return;
      node.addEventListener(isCheckbox ? "change" : "input", () => {
        if (!state.campaign) state.campaign = deepClone(DEFAULT_STATE.campaign);
        state.campaign[key] = isCheckbox ? node.checked : node.value;
        saveState();
        scheduleRender();
      });
    };
    bindCampaignInput(el.inpCampLine1, "line1");
    bindCampaignInput(el.inpCampLine2, "line2");
    bindCampaignInput(el.inpCampDate, "openingDate");
    bindCampaignInput(el.inpCampSalNum, "salaryRange");
    bindCampaignInput(el.inpCampSalUnit, "salaryUnit");
    bindCampaignInput(el.chkCampHighlight, "showHighlight", true);
    bindCampaignInput(el.inpCampHlTitle, "highlightTitle");
    bindCampaignInput(el.inpCampHlBullets, "highlightBullets");
    bindCampaignInput(el.inpCampStep1, "step1Label");
    bindCampaignInput(el.inpCampStep2, "step2Label");
    bindCampaignInput(el.inpCampStep3, "step3Label");

    // Brand Theme & Colors (both Brand tab cards and Quick Theme Bar above preview)
    document.querySelectorAll(".theme-option, .quick-theme-pill").forEach((btn) => {
      btn.addEventListener("click", async () => {
        state.brand.theme = btn.dataset.theme;
        saveState();
        syncFormInputs();
        await syncAssetsFromState();
      });
    });

    if (el.selHeroPreset) {
      el.selHeroPreset.addEventListener("change", async () => {
        state.brand.heroPreset = el.selHeroPreset.value;
        state.brand.heroDataUrl = "";
        saveState();
        await syncAssetsFromState();
      });
    }

    // 3 Step Photo Uploads for Campaign Theme
    const bindStepUpload = (inputNode, key, label) => {
      if (!inputNode) return;
      inputNode.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          if (!state.campaign) state.campaign = deepClone(DEFAULT_STATE.campaign);
          state.campaign[key] = await compressImageFile(file, 500, false);
          saveState();
          await syncAssetsFromState();
          showToast(`อัปเดต${label}เรียบร้อยแล้ว`);
        } catch (err) {
          showToast(err.message);
        }
        e.target.value = "";
      });
    };
    bindStepUpload(el.fileStep1, "step1DataUrl", "ภาพขั้นตอนที่ 1");
    bindStepUpload(el.fileStep2, "step2DataUrl", "ภาพขั้นตอนที่ 2");
    bindStepUpload(el.fileStep3, "step3DataUrl", "ภาพขั้นตอนที่ 3");

    document.querySelectorAll(".palette-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        state.brand.primaryColor = dot.dataset.primary;
        state.brand.accentColor = dot.dataset.accent;
        saveState();
        syncFormInputs();
        scheduleRender();
      });
    });

    const updateColor = (field, value) => {
      if (!/^#[0-9A-Fa-f]{6}$/.test(value)) return;
      state.brand[field] = value;
      saveState();
      syncFormInputs();
      scheduleRender();
    };

    el.inpPrimaryColor.addEventListener("input", () => updateColor("primaryColor", el.inpPrimaryColor.value));
    el.inpPrimaryHex.addEventListener("input", () => updateColor("primaryColor", el.inpPrimaryHex.value.trim()));
    el.inpAccentColor.addEventListener("input", () => updateColor("accentColor", el.inpAccentColor.value));
    el.inpAccentHex.addEventListener("input", () => updateColor("accentColor", el.inpAccentHex.value.trim()));

    el.inpOrgName.addEventListener("input", () => {
      state.brand.orgName = el.inpOrgName.value;
      saveState();
      scheduleRender();
    });

    el.chkLogoPill.addEventListener("change", () => {
      state.brand.logoPill = el.chkLogoPill.checked;
      saveState();
      scheduleRender();
    });

    el.chkBrandPattern.addEventListener("change", () => {
      state.brand.showPattern = el.chkBrandPattern.checked;
      saveState();
      scheduleRender();
    });

    el.chkShowHero.addEventListener("change", () => {
      state.brand.showHero = el.chkShowHero.checked;
      saveState();
      scheduleRender();
    });

    // Logo Upload
    el.fileLogo.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        state.brand.logoDataUrl = await compressImageFile(file, 700, true);
        saveState();
        await syncAssetsFromState();
        showToast("อัปโหลดโลโก้เรียบร้อยแล้ว");
      } catch (err) {
        showToast(err.message);
      }
      e.target.value = "";
    });

    el.btnRemoveLogo.addEventListener("click", async () => {
      state.brand.logoDataUrl = "";
      saveState();
      await syncAssetsFromState();
      showToast("กลับไปใช้ตราสัญลักษณ์เริ่มต้นแล้ว");
    });

    // Hero Storefront Photo Override / Restore Default
    el.fileHero.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        state.brand.heroDataUrl = await compressImageFile(file, 1400, false);
        state.brand.showHero = true;
        saveState();
        syncFormInputs();
        await syncAssetsFromState();
        showToast("อัปเดตภาพหน้าร้านเรียบร้อยแล้ว");
      } catch (err) {
        showToast(err.message);
      }
      e.target.value = "";
    });

    el.btnRemoveHero.addEventListener("click", async () => {
      state.brand.heroDataUrl = "";
      saveState();
      await syncAssetsFromState();
      showToast("กลับไปใช้ภาพหน้าร้าน แซ่บอีลี่ เริ่มต้นแล้ว");
    });

    // Patterns / Notes events
    if (el.patternForm) {
      el.patternForm.addEventListener("submit", savePatternForm);
      el.btnPatCancel.addEventListener("click", resetPatternForm);
      el.patternSearch.addEventListener("input", renderPatternList);
      el.patternList.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-pat-action]");
        if (!btn) return;
        const card = btn.closest(".pattern-card");
        if (!card) return;
        const id = card.dataset.id;
        const idx = (state.patterns || []).findIndex((p) => p.id === id);
        if (idx === -1) return;
        const pat = state.patterns[idx];
        const action = btn.dataset.patAction;

        if (action === "copy") {
          copyPlainText(pat.body, `คัดลอก "${pat.title}" เรียบร้อยแล้ว`);
        } else if (action === "apply-benefits") {
          state.content.benefitsText = pat.body;
          state.content.showBenefits = true;
          saveState();
          syncFormInputs();
          scheduleRender();
          showToast(`นำสวัสดิการ "${pat.title}" ขึ้นบนโปสเตอร์แล้ว`);
        } else if (action === "apply-job") {
          const targetJob =
            state.mode === "single"
              ? state.jobs.find((j) => j.id === state.spotlightJobId)
              : state.jobs.find((j) => j.active) || state.jobs[0];
          if (!targetJob) {
            showToast("กรุณาเลือกตำแหน่งงานก่อน");
            return;
          }
          if (pat.category === "duties") {
            targetJob.duties = pat.body;
          } else {
            targetJob.requirements = pat.body;
          }
          saveState();
          scheduleRender();
          showToast(`นำ "${pat.title}" ใส่ในตำแหน่ง "${targetJob.title}" แล้ว`);
        } else if (action === "edit") {
          el.patEditId.value = pat.id;
          el.patTitle.value = pat.title;
          el.patCat.value = pat.category || "reply";
          el.patBody.value = pat.body;
          el.patternFormHeading.textContent = "แก้ไขแพทเทิร์น";
          el.btnPatSubmit.textContent = "บันทึกการแก้ไข";
          el.btnPatCancel.classList.remove("hidden");
          el.patTitle.focus();
        } else if (action === "delete") {
          state.patterns.splice(idx, 1);
          saveState();
          renderPatternList();
          showToast(`ลบแพทเทิร์น "${pat.title}" แล้ว`);
        }
      });
    }

    // Branches list
    el.inpBranches.addEventListener("input", () => {
      state.branches = el.inpBranches.value
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      saveState();
      renderBranchDatalist();
    });

    // Backup, CSV Import & Reset
    el.fileImportCsv.addEventListener("change", (e) => {
      importHrCenterCsv(e.target.files[0]);
      e.target.value = "";
    });
    el.btnExportJson.addEventListener("click", exportJsonBackup);
    el.fileImportJson.addEventListener("change", (e) => {
      importJsonBackup(e.target.files[0]);
      e.target.value = "";
    });

    el.btnResetDemo.addEventListener("click", async () => {
      if (!confirm("ยืนยันการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้นของ แซ่บอีลี่?")) return;
      state = deepClone(DEFAULT_STATE);
      saveState();
      syncFormInputs();
      await syncAssetsFromState();
      showToast("รีเซ็ตข้อมูลกลับเป็นค่าเริ่มต้นแล้ว");
    });

    // Top & Mobile Exports
    el.btnDownloadPng.addEventListener("click", () => exportImage("image/png", "png"));
    el.btnDownloadJpg.addEventListener("click", () => exportImage("image/jpeg", "jpg"));
    el.btnPrintA4.addEventListener("click", printA4);
    el.btnCopyCaption.addEventListener("click", copyFacebookCaption);

    if (el.mobBtnDownload) el.mobBtnDownload.addEventListener("click", () => exportImage("image/png", "png"));
    if (el.mobBtnPrint) el.mobBtnPrint.addEventListener("click", printA4);
    if (el.mobBtnCaption) el.mobBtnCaption.addEventListener("click", copyFacebookCaption);

    // Mobile View Switcher (Editor <-> Preview)
    document.querySelectorAll("[data-mobile-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const showPreview = btn.dataset.mobileView === "preview";
        if (el.appShell) {
          el.appShell.classList.toggle("mobile-show-preview", showPreview);
        }
        document.querySelectorAll("[data-mobile-view]").forEach((b) => {
          b.classList.toggle("active", b.dataset.mobileView === btn.dataset.mobileView);
        });
        if (showPreview) scheduleRender();
      });
    });

    // Edit Modal
    el.editForm.addEventListener("submit", saveEditModal);
    el.btnCloseModal.addEventListener("click", closeEditModal);
    el.btnCancelModal.addEventListener("click", closeEditModal);
    el.editModal.addEventListener("click", (e) => {
      if (e.target === el.editModal) closeEditModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.editModal.classList.contains("hidden")) {
        closeEditModal();
      }
    });
  }

  /* ---------- Init ---------- */
  async function init() {
    bindEvents();
    syncFormInputs();
    await syncAssetsFromState();

    if (restoredFromV1) {
      showToast("กู้คืนข้อมูลตำแหน่งและข้อความที่แก้ไขไว้กลับมาเรียบร้อยแล้ว");
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        scheduleRender();
      });
    }
  }

  init();
})();
