# INTERACTION TEST MATRIX

الحالات تخص الاختبار المحدد في الخلية. PASS يعني تحققًا مرصودًا، وBLOCKED يعني أن النتيجة لم تُثبت أو أن الإجراء الخارجي لم يُرسل. NOT APPLICABLE يعني عدم وجود الوظيفة ضمن الفحص.

| المشروع | العرض والصور | الأزرار والتفاعل | النماذج | الروابط الداخلية | الوسائط و3D |
| --- | --- | --- | --- | --- | --- |
| معرض النجار للأثاث والمطابخ | PASS | BLOCKED (15 PASS / 7 غير محسوم) | PASS (preview) | PASS | NOT APPLICABLE |
| عيادة د. عاصم عبيد البيطرية | PASS | BLOCKED (6 PASS / 2 غير محسوم) | PASS (preview) | NOT APPLICABLE | NOT APPLICABLE |
| عيادة الشعراء البيطرية | PASS | BLOCKED (4 PASS / 1 غير محسوم) | PASS (preview) | NOT APPLICABLE | NOT APPLICABLE |
| قاعة إليا للأفراح | PASS | BLOCKED (8 PASS / 2 غير محسوم) | PASS (preview) | PASS | NOT APPLICABLE |
| قاعة ريفيرا للمناسبات | PASS | BLOCKED (16 PASS / 1 غير محسوم) | PASS (preview) | NOT APPLICABLE | NOT APPLICABLE |
| سامح حسن بيوتي سالون | PASS | BLOCKED (1 PASS / 0 غير محسوم) | PASS (preview) | PASS | video: PASS |
| Rosale Flowers | PASS | BLOCKED (20 PASS / 2 غير محسوم) | PASS (preview) | PASS | NOT APPLICABLE |
| بصريات ايما | PASS | BLOCKED (7 PASS / 1 غير محسوم) | PASS (preview) | BLOCKED | video: PASS |
| بدير للستائر والأنتيكات | PASS | BLOCKED (6 PASS / 0 غير محسوم) | NOT APPLICABLE | NOT APPLICABLE | video: PASS (normal motion, separate test) |
| باركاديلو للحيوانات الأليفة | PASS | BLOCKED (5 PASS / 0 غير محسوم) | NOT APPLICABLE | NOT APPLICABLE | model: PASS |
| ديزني لاند — حضانة أطفال | PASS | BLOCKED (0 PASS / 1 غير محسوم) | PASS (enquiry link) | PASS | model: PASS |
| كارما كار كير ٧٧ | PASS | BLOCKED (3 PASS / 1 غير محسوم) | NOT APPLICABLE | NOT APPLICABLE | video: PASS |
| My Bike Shop | PASS | BLOCKED (8 PASS / 1 غير محسوم) | NOT APPLICABLE | NOT APPLICABLE | model: PASS; disassembly: PASS |
| دراي كلين سوبر ستار ٢ | PASS | BLOCKED (11 PASS / 0 غير محسوم) | NOT APPLICABLE | PASS | video: PASS |
| M&S Gift Gallery — هدايا وشنط | PASS | BLOCKED (10 PASS / 1 غير محسوم) | NOT APPLICABLE | NOT APPLICABLE | video: PASS |
| CUP IT | PASS (8 widths) | PASS (cart and checkout, 390/1440) | PASS (local reservation) | PASS (menu and reserve flow) | NOT APPLICABLE |
| EduBridge — جسر التعلّم | PASS (390/1440 source layout) | PASS (English language switch) | NOT APPLICABLE | PASS 10 / FAIL 0 / BLOCKED 1 | BLOCKED (full media review) |
| KAFA — قهوة بطابع مختلف | PASS (390/1440 source layout) | PASS (Add coffee to cart) | NOT APPLICABLE | PASS 5 / FAIL 0 / BLOCKED 1 | BLOCKED (full media review) |
| Mac / Guide | PASS (390/1440 source layout) | PASS (Pro filter) | NOT APPLICABLE | PASS 4 / FAIL 0 / BLOCKED 111 | BLOCKED (full media review) |
| أبو عوف — من الحبة للفنجان | PASS (390/1440 source layout) | PASS (Coffee catalog navigation) | NOT APPLICABLE | PASS 0 / FAIL 0 / BLOCKED 0 | BLOCKED (full media review) |
| ميزان — تحليل المحتوى | PASS (390/1440 source layout) | PASS (Published model produced an analysis) | NOT APPLICABLE | PASS 0 / FAIL 0 / BLOCKED 0 | BLOCKED (full media review) |
| MacBook Pro — After Dark | PASS (390/1440 source layout) | PASS (Scroll experience) | NOT APPLICABLE | PASS 2 / FAIL 0 / BLOCKED 0 | BLOCKED (full media review) |
| مصنّف الأشياء الذكية | PASS (390/1440 source layout) | PASS (Sample image classification) | NOT APPLICABLE | PASS 1 / FAIL 0 / BLOCKED 0 | BLOCKED (full media review) |
| كشف معدات السلامة | PASS (390/1440 source layout) | PASS (Sample image detection) | NOT APPLICABLE | PASS 0 / FAIL 0 / BLOCKED 0 | BLOCKED (full media review) |
| EduBridge original | PASS (390/1440 source layout) | PASS (English language switch) | NOT APPLICABLE | PASS 11 / FAIL 0 / BLOCKED 1 | BLOCKED (full media review) |
| Concept Sites landing | PASS (prior HTTP/layout check) | BLOCKED (title-only landing) | NOT APPLICABLE | PASS (individual project URLs) | NOT APPLICABLE |
| HAGER Portfolio V2 | PASS (6 widths) | PASS (navigation, filters, language, 3D, GSAP hover) | NOT APPLICABLE | BLOCKED (51/52 HTTPS; LinkedIn 999) | PASS (WebGL and fallback) |

## تفسير النتائج

اختبارات الأزرار العامة ترصد تغيرًا في الواجهة. الأزرار الافتراضية التي لم تغيّر الحالة، أو اختفت أثناء إعادة العرض، بقيت BLOCKED. اختبارات مخصصة إضافية نجحت لبدير وديزني والمجسمات وسلة وحجز CUP IT. نماذج الاستفسار اختُبرت بوضع preview دون إرسال إلى الخادم. فُحصت الروابط الخارجية القابلة للقراءة دون فتح إجراءات الاتصال أو إرسال رسائل. اختبارات الفيديو شغلت أول فيديو في كل صفحة معنية فقط. تفاصيل كل محاولة محفوظة في ملفات JSON المصاحبة.
