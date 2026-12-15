/* FitPlan frontend: vanilla JS, bilingual (Arabic / English). */

// ---------------------------------------------------------------- i18n
const I18N = {
  ar: {
    tagline: "نظّم تمارينك وأكلك في مكان واحد",
    login: "تسجيل الدخول", register: "إنشاء حساب", name: "الاسم", email: "البريد الإلكتروني",
    password: "كلمة المرور", showPassword: "إظهار", hidePassword: "إخفاء",
    arabicPassword: "كلمة المرور فيها حروف عربية. إذا سجلت حسابك بكيبورد إنجليزي، غيّر لغة الكيبورد.", noAccount: "ما عندك حساب؟", haveAccount: "عندك حساب؟",
    today: "اليوم", plan: "الجدول", food: "الأكل", profile: "ملفي", social: "المجتمع", coach: "المدرب",
    fitTitle: "كم باقي لي؟", fitDesc: "قلّي كم باقي من سعراتك وبروتينك، وبقترح لك أكل يكمّل يومك بالضبط.",
    fitOpen: "لاقي أكل يكمّل يومي", fitLeft: "باقي لك اليوم", fitFind: "لاقي", fitFor: "لوجبة", fitAny: "أي وقت",
    fitNone: "ما لقينا شي يناسب. جرّب تزيد السعرات أو تشيل حد الكارب والدهون.", fitDone: "خلصت سعراتك لليوم، أحسنت.",
    fitAdd: "أضف", fitAdded: "انضاف لأكلك", fitLimitHint: "الكارب والدهون اختياري: إذا عبيتهم، ما بنقترح شي يتعداهم.",
    fitTotals: "المجموع", fitOptions: "اقتراحات",
    busy: "الجهاز مشغول؟", swapTitle: "بدائل لـ {name}", swapSub: "نفس العضلات، بأجهزة ثانية. التبديل لتمرين اليوم بس، وجدولك ما بيتغير.",
    sameAngle: "نفس الزاوية", nearAngle: "زاوية قريبة", startWith: "ابدأ بـ {w} {kg}", perHand: "لكل يد", fromLast: "حسب آخر مرة سويته",
    noSwaps: "ما لقينا بديل مناسب لهالتمرين.", swapDo: "بدّل", swappedFrom: "بدل {name}", undoSwap: "رجّع الأصلي", swapDone: "تبدّل التمرين",
    eq_barbell: "بار", eq_dumbbell: "دمبل", eq_machine: "جهاز", eq_cable: "كيبل", eq_smith: "سميث", eq_bodyweight: "وزن الجسم",
    streaksTitle: "الستريك", endsTonight: "بينتهي الليلة", streakDaysLabel: "يوم ستريك", streakHow: "كيف يشتغل؟", last14: "آخر 14 يوم",
    streakSafe: "اتمرنت اليوم، ستريكك بأمان لحد {d}.", streakRestDay: "يوم راحة. تمرّن بأي يوم لحد {d} عشان يكمل.",
    streakLastChance: "آخر فرصة: تمرّن اليوم وإلا بينتهي ستريكك الليلة.", streakStart: "تمرّن اليوم وسجّل تمرينك، ويبلش ستريكك.",
    streakBest: "أفضل ستريك وصلتله: {n}", friendStreaks: "ستريك مع أصحابك",
    friendsNone: "ما عندك أصحاب لسا. تابع صاحبك وخليه يتابعك، ويبلش ستريككم.",
    help1: "سجّل تمرينك بصفحة اليوم. كل تمرين بيحافظ على الستريك.", help2: "مسموح يومين راحة ورا بعض. اليوم الثالث بدون تمرين بينهي الستريك.",
    help3: "الرقم بيعد الأيام من أول تمرين بالستريك لليوم.", help4: "تابع صاحبك ويتابعك، وبيصير بينكم ستريك يعد الأيام اللي كنتوا فيها الاثنين مكمّلين. إذا صاحبك ما اتمرن، انكزه.",
    bothTrained: "اتمرنتوا الاثنين اليوم", friendTrained: "{name} اتمرن اليوم", friendRisk: "ستريك {name} بينتهي الليلة",
    friendNotYet: "{name} ما اتمرن اليوم", friendBroken: "بيبلش لما تكونوا الاثنين مكمّلين", nudge: "نكز", nudged: "نكزته",
    nudgeSent: "وصلت النكزة لـ {name}", nudgedYou: "{names} نكزك: يلا عالجيم!", dismiss: "تمام",
    targetsTab: "احتياجي", nOfM: "{n} <small>من</small> {m}", settingsTab: "الإعدادات", thisWeekWorkouts: "تمارين هالأسبوع", weightNow: "وزنك",
    muscleSub: "كم مجموعة اشتغلت كل عضلة هالأسبوع.", strengthSubTxt: "كم زادت قوتك آخر 8 أسابيع.", adherenceSub: "كم تمرين سويت من اللي بجدولك.",
    nutritionSub: "أكلك آخر 7 أيام مقارنة بهدفك.", weightSub: "متوسط وزنك كل أسبوع.", showAllMuscles: "كل العضلات ({n})", byExercise: "حسب التمرين",
    coachSub: "مدربك الشخصي، يعرف جدولك وتمارينك وأكلك ووزنك.", coachWeekly: "ملخص الأسبوع", coachWeeklyMake: "اكتب لي ملخص هالأسبوع",
    coachWeeklyHint: "كل أسبوع يكتب لك المدرب شو تحسّن، وشو ناقص، وهدفك للأسبوع الجاي.", coachChat: "اسأل مدربك",
    coachPlaceholder: "اكتب سؤالك…", coachSend: "إرسال", coachTyping: "المدرب عم يكتب…", coachLeft: "باقيلك {n} اليوم",
    coachLimit: "خلصت رسايل اليوم. ارجع بكرة.", coachUnavailable: "المدرب مو متاح حالياً، جرّب بعد شوي.",
    coachDisclaimer: "المدرب ذكاء اصطناعي وممكن يغلط، ومو بديل عن الطبيب. إذا عندك ألم أو إصابة راجع مختص.",
    coachApply: "طبّق التغييرات", coachApplied: "انطبّقت على جدولك", coachAppliedToast: "تعدّل جدولك",
    coachChanges: "تغييرات مقترحة على جدولك", actAdd: "إضافة", actUpdate: "تعديل", actRemove: "حذف", coachClear: "مسح المحادثة",
    coachStart1: "كيف أسبوعي لحد الحين؟", coachStart2: "زبّط جدولي للعضلات الناقصة", coachStart3: "شو آكل اليوم عشان أوصل للبروتين؟",
    coachStart4: "وزني ما عم ينزل، ليش؟", coachEmpty: "جرّب تسأل:", onDay: "يوم {d}",
    hello: "هلا", todaysWorkout: "تمرين اليوم", restDay: "يوم راحة", restText: "العضلات تكبر وقت الراحة. اشرب ماي ونام زين.",
    noPlan: "ما عندك جدول تمارين للحين", createPlan: "سوّ جدولك", done: "تم اليوم ✓",
    kg: "كغ", reps: "تكرار", set: "#", last: "آخر مرة", tryWeight: "جرّب", saveWorkout: "حفظ التمرين",
    saved: "تم الحفظ", nutritionToday: "أكل اليوم", remaining: "باقي", of: "من", over: "زيادة",
    kcal: "سعرة", protein: "بروتين", carbs: "كارب", fat: "دهون", g: "غ",
    setupProfile: "كمّل ملفك عشان نحسب احتياجك", goProfile: "روح لملفي",
    chooseDays: "اختر أيام التمرين (من 2 إلى 6)", generate: "سوّ الجدول", regenerate: "جدول جديد",
    cancel: "إلغاء", addExercise: "أضف تمرين", add: "إضافة", progress: "تقدّمك", pickExercise: "اختر تمرين",
    noProgress: "سجّل هذا التمرين عشان يطلع لك التقدّم", e1rm: "أقصى وزن متوقع لعدّة وحدة",
    breakfast: "فطور", lunch: "غداء", dinner: "عشاء", snack: "سناك", nothingYet: "ما سجلت شي",
    addFood: "أضف أكل", searchFood: "ابحث: دجاج، رز، بيض…", grams: "الكمية (غرام)", meal: "الوجبة",
    customFood: "أكل مو موجود؟ أضفه بنفسك", nameAr: "الاسم بالعربي", nameEn: "الاسم بالإنجليزي",
    per100: "القيم لكل 100 غرام", createFood: "حفظ الأكل", added: "تمت الإضافة",
    yourTargets: "احتياجك اليومي", sex: "الجنس", male: "ذكر", female: "أنثى", age: "العمر",
    height: "الطول (سم)", weight: "الوزن (كغ)", activity: "النشاط", goal: "الهدف",
    sedentary: "قليل الحركة", light: "خفيف (1-2 يوم)", moderate: "متوسط (3-5 أيام)", active: "عالي (6-7 أيام)", very_active: "عالي جداً",
    cut: "تنشيف", maintain: "ثبات", bulk: "تضخيم", save: "حفظ", logout: "تسجيل خروج",
    calories: "السعرات", tdee: "الحرق اليومي", bmr: "الحرق الأساسي",
    targetsNote: "الأرقام تقديرية (معادلة Mifflin-St Jeor). لو عندك حالة صحية، استشر مختص.",
    error: "صار خطأ، حاول مرة ثانية", deleted: "تم الحذف", fillSets: "اكتب الوزن والتكرار لمجموعة وحدة على الأقل",
    startOver: "ابدأ من جديد", howToStart: "كيف تبي تسوي جدولك؟",
    templateTitle: "جدول جاهز", templateDesc: "تختار أيامك ونسوي لك جدول متكامل، وبعدها تعدّل عليه براحتك.",
    customTitle: "ابنِ جدولك بنفسك", customDesc: "تبدأ من الصفر: تختار الأيام وتسميها وتحط التمارين اللي تبيها.",
    startCustom: "ابدأ من الصفر", replaceWarn: "جدولك الحالي بيتبدل (سجل تمارينك ما ينحذف).",
    dayName: "اسم اليوم (مثلاً: صدر وتراي)", deleteDay: "حذف اليوم", sure: "متأكد؟",
    addDay: "أضف يوم تمرين", allDaysUsed: "كل أيام الأسبوع مستخدمة", pickExerciseOpt: "اختر تمرين…",
    sets: "مجموعات", repsShort: "تكرار", emptyDay: "ما فيه تمارين. أضف أول تمرين من تحت.",
    customExercise: "تمرين مو موجود؟ أضفه بنفسك", muscle: "العضلة", createExercise: "حفظ التمرين",
    myExercises: "تماريني",
    theme: "تبديل المظهر", rest: "راحة", restDone: "يلا المجموعة الجاية",
    cat_all: "الكل", cat_protein: "لحوم وبيض", cat_dairy: "ألبان وأجبان", cat_grains: "خبز ونشويات", cat_legumes: "بقوليات",
    cat_veg: "خضار", cat_fruit: "فواكه", cat_nuts: "مكسرات وبذور", cat_fats: "زيوت وإضافات", cat_dishes: "أطباق",
    cat_fastfood: "وجبات سريعة", cat_snacks: "سناكات وحلويات", cat_drinks: "مشروبات", cat_supplements: "مكملات", cat_mine: "أكلاتي",
    approxNote: "قيم الأطباق تقريبية لأنها تختلف من مطبخ لمطبخ.", noFoodMatch: "ما لقينا شي. جرّب كلمة ثانية أو أضفه كأكل خاص.", proteinShort: "بروتين",
    forgotPassword: "نسيت كلمة السر؟", recoverTitle: "رجّع حسابك", recoverHint: "اكتب الإيميل يلي سجّلت فيه، ومنبعتلك عليه رمز من 6 أرقام.",
    sendCode: "ابعتلي الرمز", codeSentTo: "بعتنا رمز من 6 أرقام على {email}. ممكن ياخد دقيقة ليوصل، وإذا ما لقيته شوف بمجلد السبام.",
    resetCode: "الرمز", newPassword: "كلمة السر الجديدة", setNewPassword: "احفظ كلمة السر الجديدة", backToLogin: "رجوع لتسجيل الدخول",
    resendCode: "ما وصلك؟ ابعت رمز جديد", changeEmail: "غيّر الإيميل", codeResent: "بعتنا رمز جديد، والقديم ما عاد يشتغل.",
    passwordReset: "تغيّرت كلمة السر ودخلت لحسابك.", emailNotSetUp: "استرجاع كلمة السر بالإيميل مو جاهز حالياً. جرّب بعدين.",
    wrongPassword: "كلمة السر غلط.", wrongCode: "الرمز غلط أو انتهت صلاحيته. تأكد منه، أو اطلب رمز جديد.",
    switchLang: "غيّر اللغة للإنجليزي",
    notifications: "الإشعارات", notificationsNew: "الإشعارات: {n} جديد", noNotifications: "ما في إشعارات لسا. لما حدا يتابعك أو يعجبه تمرينك بتشوفه هون.",
    notifFollowed: "{name} بلّش يتابعك", notifFollowedBack: "{name} بلّش يتابعك، وإنت بتتابعه", notifLiked: "{name} عجبه تمرينك ({day})", followBack: "تابعه",
    tooManyTries: "محاولات كتير. استنى شوي (حوالي ربع ساعة) وجرّب مرة تانية.",
    pwTooLong: "كلمة السر طويلة كتير. خليها أقصر (حتى 36 حرف عربي أو 72 حرف إنجليزي).",
    pwWeak: "كلمة السر سهلة كتير ينحزر. استعمل كلمة أطول فيها أحرف وأرقام مختلفة.",
    pwSame: "كلمة السر الجديدة نفس القديمة.",
    badLogin: "الإيميل أو كلمة السر غلط.",
    usernameTaken: "اسم المستخدم هاد مأخود، أو قريب كتير من اسم حدا تاني (منعتبر . و _ متل بعض، و0 متل o، و1 متل l). جرّب اسم تاني.",
    emailTaken: "في حساب بهالإيميل. سجّل دخول، أو استعمل \"نسيت كلمة السر؟\".",
    emailOrUsernameTaken: "الإيميل أو اسم المستخدم مأخود. جرّب مرة تانية.",
    passwordTitle: "تغيير كلمة السر", currentPassword: "كلمة السر الحالية", changePassword: "غيّر كلمة السر",
    passwordChanged: "تغيّرت كلمة السر، وطلعت من كل الأجهزة التانية.",
    devicesTitle: "الأجهزة", devicesHint: "إذا ضاع موبايلك أو فتحت حسابك على جهاز مو إلك، اطلع منه من هون.",
    logoutAll: "اطلع من كل الأجهزة التانية", loggedOutAll: "طلعت من كل الأجهزة التانية.",
    accountTitle: "الحساب",
    deleteTitle: "حذف الحساب", deleteHint: "بيحذف حسابك وجدولك وتمارينك وأكلك وستريكك نهائياً. ما في رجعة.",
    deleteAccount: "احذف حسابي", deleteConfirm: "اضغط مرة ثانية للحذف النهائي", accountDeleted: "انحذف حسابك",
    termsLink: "شروط الاستخدام", privacyLink: "سياسة الخصوصية", agreeTerms: "بإنشاء الحساب بتوافق على {terms} و{privacy}.", legalLine: "{privacy}، {terms}",
    offline: "ما في اتصال بالإنترنت. تأكد من الشبكة وجرّب مرة ثانية.",
    network: "ما قدرنا نوصل للسيرفر. جرّب مرة ثانية بعد شوي.",
    serverError: "صار خطأ عندنا بالسيرفر، مو منك. جرّب مرة ثانية بعد شوي.",
    tapCheck: "اضغط ✓ بعد ما تخلص كل مجموعة", recentFoods: "أكلت قبل", serving: "حصة", total: "المجموع",
    markOne: "علّم مجموعة وحدة على الأقل ✓", warmupNote: "اقتراح",
    eatFor_cut: "عشان تنشّف، كُل", eatFor_maintain: "عشان تثبت على وزنك، كُل", eatFor_bulk: "عشان تضخّم، كُل",
    kcalPerDay: "سعرة باليوم",
    explain_cut: "هذا أقل من حرقك اليومي ({tdee} سعرة) بـ {diff} سعرة، يعني بتنزل تقريبًا {kg} كغ بالأسبوع.",
    explain_maintain: "هذا نفس حرقك اليومي، فوزنك بيثبت تقريبًا.",
    explain_bulk: "هذا أكثر من حرقك اليومي ({tdee} سعرة) بـ {diff} سعرة، يعني بتزيد تقريبًا {kg} كغ بالأسبوع.",
    floorNote: "رفعنا الرقم للحد الأدنى الآمن. لا تاكل أقل من كذا بدون إشراف مختص.",
    compareGoals: "قارن الأهداف (اضغط لتغيير هدفك)",
    proteinTitle: "البروتين", proteinMin: "أقل شي", proteinBest: "الأفضل لك", proteinMax: "الحد الأعلى",
    proteinExplain: "حاول ما تنزل عن {min} غ باليوم. {rec} غ هو الأنسب لهدفك، والزيادة فوق {max} غ ما لها فايدة واضحة للعضل.",
    perMeal: "يعني تقريبًا {n} غ بروتين في كل وجبة لو تاكل 4 وجبات.",
    proteinExample: "للمقارنة: 150 غ صدر دجاج فيها 46 غ بروتين، و3 بيضات فيها 19 غ، وعلبة زبادي يوناني فيها 17 غ.",
    carbsFat: "الكارب والدهون", fatRange: "بين {min} و{max} غ", carbsRest: "الباقي من سعراتك",
    howCalc: "كيف حسبنا هالأرقام؟",
    calcLine1: "الحرق الأساسي (جسمك وهو مرتاح): {bmr} سعرة",
    calcLine2: "× معامل نشاطك {f} = حرقك اليومي: {tdee} سعرة",
    calcLine3_cut: "− 20% عشان التنشيف = {cal} سعرة", calcLine3_maintain: "بدون تعديل = {cal} سعرة", calcLine3_bulk: "+ 10% عشان التضخيم = {cal} سعرة",
    yourInfo: "معلوماتك", saveAndCalc: "احسب احتياجي",
    howTo: "طريقة الأداء", tipTitle: "نصيحة", watchVideo: "شاهد فيديو على يوتيوب", primaryMuscles: "العضلة الأساسية", secondaryMuscles: "عضلات مساعدة",
    front: "أمام", back: "خلف", noGuide: "ما فيه شرح مكتوب لهالتمرين لأنك أضفته بنفسك، بس تقدر تشوف فيديو.", close: "إغلاق",
    mu_chest: "صدر", mu_shoulders: "أكتاف", mu_rear_delts: "كتف خلفي", mu_traps: "ترابيس", mu_biceps: "بايسبس", mu_triceps: "ترايسبس",
    mu_forearms: "ساعد", mu_lats: "ظهر (لاتس)", mu_lower_back: "أسفل الظهر", mu_abs: "بطن", mu_glutes: "مؤخرة", mu_quads: "فخذ أمامي",
    mu_hamstrings: "فخذ خلفي", mu_calves: "سمانة",
    findFriends: "ابحث بالاسم أو اسم المستخدم", follow: "تابِع", following: "تتابعه", followsYou: "يتابعك",
    followers: "متابِع", followingCount: "تتابع", workoutsCount: "تمرين", feedTitle: "آخر التمارين",
    feedEmpty: "ما فيه تمارين للحين. تابع أصحابك عشان تشوف تمارينهم هنا، وتمارينك بتطلع لهم.",
    shareHandle: "شارك اسمك", shareText: "تابعني على FitPlan: @{u}", copied: "تم النسخ", you: "أنت",
    setsLabel: "مجموعة", volumeLabel: "كغ إجمالي", exercisesLabel: "تمارين", best: "أفضل",
    todayRel: "اليوم", yesterdayRel: "أمس", daysAgo: "قبل {n} أيام", privateProfile: "هذا الحساب خاص، تمارينه مخفية.",
    socialSettings: "المجتمع والخصوصية", usernameLabel: "اسم المستخدم", privateLabel: "حساب خاص",
    privateHint: "لو فعّلته، محد يشوف تمارينك غيرك.", noResults: "ما لقينا أحد", noWorkoutsYet: "ما سجّل تمارين للحين",
    perSide: "على كل جهة", barNote: "مع بار 20 كغ", underBar: "الوزن أقل من وزن البار (20 كغ)",
    enterWeight: "اكتب الوزن ونحسب لك الأقراص", approx: "أقرب تركيبة", noPlates: "البار لحاله",
    greeting: "هلا {name}",
    tabSearch: "بحث", tabSaved: "وجباتي", tabQuick: "سريع", addTo: "أضف إلى",
    savedMeals: "وجباتي المحفوظة", noSavedMeals: "ما عندك وجبات محفوظة. اضغط جنب أي وجبة سجّلتها عشان تحفظها.",
    items: "أصناف", recipes: "وصفاتي", noRecipes: "سوّ وصفة من مكوناتها، مثل كبسة البيت، ونحسب لك سعرات الحصة.",
    newRecipe: "+ وصفة جديدة", addServing: "+ حصة", perServing: "للحصة", servings: "عدد الحصص",
    cookedWeight: "الوزن بعد الطبخ (اختياري، غ)", cookedHint: "الطبخ يغيّر الوزن (الرز يشرب ماي واللحم ينكمش). لو تعرف الوزن بعد الطبخ، الحساب يصير أدق.",
    ingredients: "المكونات", addIngredient: "ابحث عن مكوّن وأضفه…", saveRecipe: "احفظ الوصفة", recipeTotal: "المجموع",
    quickHint: "لما تاكل برا وتعرف السعرات تقريبًا، اكتبها مباشرة.", quickName: "وش أكلت؟ (اختياري)",
    saveAsMeal: "احفظ كوجبة", mealName: "اسم الوجبة", copyYesterday: "انسخ أمس", copyMealYesterday: "انسخ من أمس",
    nothingToCopy: "ما فيه شي تنسخه من أمس", copiedN: "نسخنا {n}", yourMeals: "وجباتك",
    water: "الماء", ml: "مل", glass: "كوب", bottle: "قارورة", waterGoalDone: "وصلت هدفك اليوم",
    adaptiveTitle: "حرقك الحقيقي", adaptiveIntro: "المعادلة تقدير عام. لو تسجّل وزنك وأكلك، نحسب حرقك الحقيقي من بياناتك أنت ونعدّل سعراتك.",
    todayWeight: "وزنك اليوم (كغ)", logWeight: "سجّل", weighIns: "مرات تسجيل الوزن", loggedDays: "أيام سجّلت فيها أكلك", periodDays: "المدة (أيام)",
    adaptiveCollecting: "نحتاج بيانات أكثر شوي. وزّن نفسك الصبح قبل الأكل، وسجّل كل أكلك.",
    adaptiveReady: "حسب بياناتك، حرقك اليومي الحقيقي تقريبًا <b>{est}</b> سعرة (المعادلة كانت تقول {formula}). معدل أكلك {avg} سعرة، ووزنك يتغير {weekly} كغ بالأسبوع.",
    applyCalories: "طبّق: {cal} سعرة باليوم", appliedLabel: "مطبّق ✓ أرقامك محسوبة من بياناتك", backToFormula: "ارجع للمعادلة",
    measuredBadge: "محسوب من بياناتك",
    m_chest: "صدر", m_back: "ظهر", m_shoulders: "أكتاف", m_legs: "أرجل", m_arms: "ذراع", m_biceps: "بايسبس", m_triceps: "ترايسبس", m_forearms: "ساعد", m_core: "بطن", m_cardio: "كارديو", m_other: "أخرى", todayTag: "اليوم",
    days: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"],
    dayOrder: [5, 6, 0, 1, 2, 3, 4],
    daysShort: ["إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت", "أحد"],
    musclesTitle: "عضلاتك هالأسبوع", musclesWeekOf: "أسبوع {d}", musclesTrained: "اشتغلت على {n} من {m} عضلة",
    st_none: "ما تمرنت", st_low: "قليل", st_close: "قريب", st_good: "ممتاز", st_high: "كثير",
    setsShort: "مجموعة", idealSets: "المثالي 10 إلى 20 مجموعة بالأسبوع لكل عضلة. التمارين المساعدة تنحسب نص مجموعة.",
    musclesFocus: "ركّز عليها بتمرينك الجاي: {list}", musclesNone: "سجّل تمرين هالأسبوع عشان تتلون عضلاتك هنا.",
    thisWeek: "هالأسبوع", prevWeek: "الأسبوع اللي قبل", nextWeek: "الأسبوع اللي بعد",
    strengthTitle: "قوة كل عضلة", strengthSub: "آخر 8 أسابيع", strengthNone: "سجّل نفس التمرين مرتين بأسبوعين مختلفين عشان يطلع تطور عضلاته.",
    strengthNote: "كل تمرين ينقاس على أول مرة سويته، والعضلة متوسط تمارينها.",
    progressTab: "تقدّمي", progressTitle: "تقدّمك",
    adherenceTitle: "الالتزام بالتمارين", adherenceThisWeek: "هالأسبوع: {done} من {planned}", adherenceNoPlan: "سوّ جدول تمارين عشان نحسب التزامك.",
    adherenceWait: "بعد أول أسبوع كامل بتطلع لك النسبة.", last4Weeks: "آخر 4 أسابيع",
    weightTitle: "الوزن الأسبوعي", weightNone: "سجّل وزنك من تبويب احتياجي عشان يطلع لك هنا.", latestWeight: "آخر وزن",
    changeOverWeeks: "التغيير خلال {n}", perWeekShort: "بالأسبوع", weeklyAvgNote: "كل عمود متوسط وزنك بالأسبوع",
    nutritionTitle: "السعرات والبروتين", last7: "آخر 7 أيام", avgCalories: "متوسط السعرات", avgProtein: "متوسط البروتين",
    daysOnTarget: "{n} من {m} على الهدف", nutritionNone: "سجّل أكلك عشان يطلع لك هنا.", targetLine: "الخط = هدفك",
    liftsTitle: "تطور الأوزان", liftsNone: "سجّل نفس التمرين مرتين عشان يطلع تطوره.", liftsNote: "حسب أقصى وزن تقديري لعدة وحدة",
    mpTitle: "مخطط الوجبات", mpDesc: "نبني لك يوم أكل كامل على قد سعراتك وبروتينك، من أكل تحبه وعلى قد ميزانيتك.",
    mpMake: "اعمل لي خطة", mpAnother: "خطة ثانية", mpLogAll: "سجّل الخطة لهاليوم", mpLogged: "انضافت الخطة لأكلك",
    mpPrefs: "التفضيلات", mpBudget: "الميزانية", budget1: "اقتصادية", budget2: "متوسطة", budget3: "مفتوحة",
    mpBudgetNote: "تقريبية، لأن الأسعار تختلف من بلد لبلد.", mpFoodsLabel: "الأكل", mpPrefsHint: "اضغط مرة = تحبه، مرتين = ما تبيه، ثلاث = عادي.",
    mpLike: "تحبه", mpAvoid: "ما تبيه", mpSwap: "بدّل", mpSwapTitle: "بدائل: {name}", mpSwapProtein: "بنفس البروتين تقريبًا",
    mpSwapKcal: "بنفس السعرات تقريبًا", mpNoSwaps: "ما فيه بدائل تناسب تفضيلاتك.", mpNeedProfile: "عبّي معلوماتك بصفحة ملفي أول.",
    mpDayTotal: "مجموع الخطة", mpRole_protein: "بروتين", mpRole_carb: "نشويات", mpRole_veg: "خضار", mpRole_fat: "دهون", mpRole_fruit: "فواكه", mpClear: "إخفاء الخطة",
    workoutSaved: "عاش! انحفظ تمرينك", yourWeek: "أسبوعك", trainingDays: "أيام تمرين", editDay: "تعديل", doneEditing: "تم",
    workoutN: "التمرين {n}", tapDay: "اضغط على يوم عشان تروح له",
  },
  en: {
    tagline: "Your workouts and meals, organized in one place",
    login: "Log in", register: "Sign up", name: "Name", email: "Email",
    password: "Password", showPassword: "Show", hidePassword: "Hide",
    arabicPassword: "Your password has Arabic letters. If you signed up on an English keyboard, switch the keyboard language.", noAccount: "No account?", haveAccount: "Have an account?",
    today: "Today", plan: "Plan", food: "Food", profile: "Profile", social: "Community", coach: "Coach",
    fitTitle: "What's left for today?", fitDesc: "Tell me the calories and protein you have left and I'll find food that fits exactly.",
    fitOpen: "Find food that fits", fitLeft: "Left today", fitFind: "Find", fitFor: "For", fitAny: "Any time",
    fitNone: "Nothing fits. Try more calories, or clear the carbs and fat limits.", fitDone: "You've used today's calories. Nice work.",
    fitAdd: "Add", fitAdded: "Added to your food", fitLimitHint: "Carbs and fat are optional: when filled in, nothing goes over them.",
    fitTotals: "Total", fitOptions: "Options",
    busy: "Machine taken?", swapTitle: "Swaps for {name}", swapSub: "Same muscles, different equipment. This only changes today's workout, not your plan.",
    sameAngle: "Same angle", nearAngle: "Close angle", startWith: "Start with {w} {kg}", perHand: "per hand", fromLast: "based on your last time",
    noSwaps: "No good swap for this exercise.", swapDo: "Swap", swappedFrom: "Instead of {name}", undoSwap: "Undo swap", swapDone: "Exercise swapped",
    eq_barbell: "Barbell", eq_dumbbell: "Dumbbells", eq_machine: "Machine", eq_cable: "Cable", eq_smith: "Smith", eq_bodyweight: "Bodyweight",
    streaksTitle: "Streak", endsTonight: "ends tonight", streakDaysLabel: "day streak", streakHow: "How it works", last14: "Last 14 days",
    streakSafe: "You trained today. Your streak is safe until {d}.", streakRestDay: "Rest day. Train any day until {d} to keep it going.",
    streakLastChance: "Last chance: train today or your streak ends tonight.", streakStart: "Train today and log it to start your streak.",
    streakBest: "Your best: {n}", friendStreaks: "Streaks with friends",
    friendsNone: "No friends yet. Follow a friend and have them follow you back to start a streak together.",
    help1: "Log your workout on the Today page. Every workout keeps your streak alive.", help2: "You can rest up to 2 days in a row. A third day without training ends the streak.",
    help3: "The number counts days, from the first workout of the streak to today.", help4: "Follow a friend who follows you back and you get a shared streak: the days you've both kept yours. If a friend hasn't trained, nudge them.",
    bothTrained: "You both trained today", friendTrained: "{name} trained today", friendRisk: "{name}'s streak ends tonight",
    friendNotYet: "{name} hasn't trained today", friendBroken: "Starts when you're both on a streak", nudge: "Nudge", nudged: "Nudged",
    nudgeSent: "Nudge sent to {name}", nudgedYou: "{names} nudged you: time for the gym!", dismiss: "OK",
    targetsTab: "Targets", nOfM: "{n} <small>of</small> {m}", settingsTab: "Settings", thisWeekWorkouts: "workouts this week", weightNow: "weight",
    muscleSub: "How many sets each muscle got this week.", strengthSubTxt: "How much stronger you got in the last 8 weeks.", adherenceSub: "Workouts done out of the ones in your plan.",
    nutritionSub: "Your food over the last 7 days against your targets.", weightSub: "Your average weight each week.", showAllMuscles: "All muscles ({n})", byExercise: "By exercise",
    coachSub: "Your personal trainer. Knows your plan, workouts, food and weight.", coachWeekly: "Weekly check-in", coachWeeklyMake: "Write this week's check-in",
    coachWeeklyHint: "Each week the coach writes what improved, what's missing, and your goal for next week.", coachChat: "Ask your coach",
    coachPlaceholder: "Type your question…", coachSend: "Send", coachTyping: "Coach is typing…", coachLeft: "{n} left today",
    coachLimit: "You've used today's messages. Come back tomorrow.", coachUnavailable: "The coach isn't available right now. Try again soon.",
    coachDisclaimer: "The coach is AI and can make mistakes. It's not a doctor: for pain or injury, see a professional.",
    coachApply: "Apply changes", coachApplied: "Applied to your plan", coachAppliedToast: "Plan updated",
    coachChanges: "Suggested changes to your plan", actAdd: "Add", actUpdate: "Change", actRemove: "Remove", coachClear: "Clear chat",
    coachStart1: "How's my week going?", coachStart2: "Adjust my plan for the muscles I'm missing", coachStart3: "What should I eat today to hit my protein?",
    coachStart4: "My weight isn't dropping. Why?", coachEmpty: "Try asking:", onDay: "on {d}",
    hello: "Hi", todaysWorkout: "Today's workout", restDay: "Rest day", restText: "Muscles grow while you rest. Hydrate and sleep well.",
    noPlan: "You don't have a workout plan yet", createPlan: "Create your plan", done: "Done today ✓",
    kg: "kg", reps: "reps", set: "#", last: "Last time", tryWeight: "Try", saveWorkout: "Save workout",
    saved: "Saved", nutritionToday: "Today's nutrition", remaining: "left", of: "of", over: "over",
    kcal: "kcal", protein: "Protein", carbs: "Carbs", fat: "Fat", g: "g",
    setupProfile: "Complete your profile so we can calculate your needs", goProfile: "Go to profile",
    chooseDays: "Pick your training days (2 to 6)", generate: "Generate plan", regenerate: "New plan",
    cancel: "Cancel", addExercise: "Add exercise", add: "Add", progress: "Your progress", pickExercise: "Pick an exercise",
    noProgress: "Log this exercise to see your progress", e1rm: "Estimated one-rep max",
    breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack", nothingYet: "Nothing logged",
    addFood: "Add food", searchFood: "Search: chicken, rice, egg…", grams: "Amount (grams)", meal: "Meal",
    customFood: "Can't find a food? Add your own", nameAr: "Arabic name", nameEn: "English name",
    per100: "Values per 100 g", createFood: "Save food", added: "Added",
    yourTargets: "Your daily targets", sex: "Sex", male: "Male", female: "Female", age: "Age",
    height: "Height (cm)", weight: "Weight (kg)", activity: "Activity", goal: "Goal",
    sedentary: "Sedentary", light: "Light (1-2 days)", moderate: "Moderate (3-5 days)", active: "Active (6-7 days)", very_active: "Very active",
    cut: "Cut", maintain: "Maintain", bulk: "Bulk", save: "Save", logout: "Log out",
    calories: "Calories", tdee: "Daily burn (TDEE)", bmr: "BMR",
    targetsNote: "Estimates based on the Mifflin-St Jeor equation. If you have a health condition, consult a professional.",
    error: "Something went wrong, please try again", deleted: "Deleted", fillSets: "Enter weight and reps for at least one set",
    startOver: "Start over", howToStart: "How do you want to build your plan?",
    templateTitle: "Ready-made plan", templateDesc: "Pick your days and get a complete plan, then edit anything you like.",
    customTitle: "Build it yourself", customDesc: "Start from scratch: choose the days, name them and add the exercises you want.",
    startCustom: "Start from scratch", replaceWarn: "Your current plan will be replaced (your workout history is kept).",
    dayName: "Day name (e.g. Chest & Triceps)", deleteDay: "Delete day", sure: "Sure?",
    addDay: "Add a training day", allDaysUsed: "Every day of the week is used", pickExerciseOpt: "Choose an exercise…",
    sets: "sets", repsShort: "reps", emptyDay: "No exercises yet. Add some below 👇",
    customExercise: "Missing an exercise? Add your own", muscle: "Muscle", createExercise: "Save exercise",
    myExercises: "My exercises",
    theme: "Toggle theme", rest: "Rest", restDone: "Next set",
    cat_all: "All", cat_protein: "Meat & eggs", cat_dairy: "Dairy", cat_grains: "Bread & grains", cat_legumes: "Legumes",
    cat_veg: "Vegetables", cat_fruit: "Fruit", cat_nuts: "Nuts & seeds", cat_fats: "Oils & extras", cat_dishes: "Dishes",
    cat_fastfood: "Fast food", cat_snacks: "Snacks & sweets", cat_drinks: "Drinks", cat_supplements: "Supplements", cat_mine: "My foods",
    approxNote: "Dish values are approximate: they vary from kitchen to kitchen.", noFoodMatch: "Nothing found. Try another word or add it as a custom food.", proteinShort: "protein",
    forgotPassword: "Forgot your password?", recoverTitle: "Get back into your account", recoverHint: "Enter the email you signed up with and we'll send you a 6-digit code.",
    sendCode: "Send me the code", codeSentTo: "We sent a 6-digit code to {email}. It can take a minute; if you can't find it, check your spam folder.",
    resetCode: "Code", newPassword: "New password", setNewPassword: "Save the new password", backToLogin: "Back to sign in",
    resendCode: "Didn't get it? Send a new code", changeEmail: "Use another email", codeResent: "New code sent; the old one no longer works.",
    passwordReset: "Password changed, and you're signed in.", emailNotSetUp: "Password reset by email isn't available right now. Try again later.",
    wrongPassword: "Wrong password.", wrongCode: "That code is wrong or has expired. Check it, or ask for a new one.",
    switchLang: "Switch to Arabic",
    notifications: "Notifications", notificationsNew: "Notifications: {n} new", noNotifications: "No notifications yet. When someone follows you or likes a workout, you'll see it here.",
    notifFollowed: "{name} started following you", notifFollowedBack: "{name} started following you; you follow them too", notifLiked: "{name} liked your workout ({day})", followBack: "Follow back",
    tooManyTries: "Too many tries. Wait about 15 minutes and try again.",
    pwTooLong: "That password is too long. Keep it under 72 English or 36 Arabic letters.",
    pwWeak: "That password is too easy to guess. Use a longer one with different letters and numbers.",
    pwSame: "The new password is the same as the old one.",
    badLogin: "Wrong email or password.",
    usernameTaken: "That username is taken, or too close to someone else's (. and _ are ignored, 0 reads as o and 1 as l). Try another.",
    emailTaken: "There's already an account with this email. Sign in, or use \"Forgot your password?\".",
    emailOrUsernameTaken: "That email or username is already taken. Try again.",
    passwordTitle: "Change password", currentPassword: "Current password", changePassword: "Change password",
    passwordChanged: "Password changed. Every other device is signed out.",
    devicesTitle: "Devices", devicesHint: "Lost your phone, or signed in on a computer that isn't yours? Sign it out from here.",
    logoutAll: "Sign out every other device", loggedOutAll: "Every other device is signed out.",
    accountTitle: "Account",
    deleteTitle: "Delete account", deleteHint: "Deletes your account, plan, workouts, meals and streaks for good. This can't be undone.",
    deleteAccount: "Delete my account", deleteConfirm: "Tap again to delete for good", accountDeleted: "Your account is deleted",
    termsLink: "Terms of use", privacyLink: "Privacy policy", agreeTerms: "By signing up you agree to the {terms} and the {privacy}.", legalLine: "{privacy}, {terms}",
    offline: "You're offline. Check your connection and try again.",
    network: "Couldn't reach the server. Try again in a moment.",
    serverError: "Something went wrong on our side, not yours. Try again in a moment.",
    tapCheck: "Tap ✓ after you finish each set", recentFoods: "Recent", serving: "serving", total: "Total",
    markOne: "Check off at least one set ✓", warmupNote: "Suggested",
    eatFor_cut: "To lose fat, eat", eatFor_maintain: "To keep your weight, eat", eatFor_bulk: "To build muscle, eat",
    kcalPerDay: "kcal per day",
    explain_cut: "That's {diff} kcal below your daily burn ({tdee} kcal), so you'll lose about {kg} kg per week.",
    explain_maintain: "That matches your daily burn, so your weight should stay about the same.",
    explain_bulk: "That's {diff} kcal above your daily burn ({tdee} kcal), so you'll gain about {kg} kg per week.",
    floorNote: "We raised this to the safe minimum. Don't eat less than this without professional supervision.",
    compareGoals: "Compare goals (tap to switch)",
    proteinTitle: "Protein", proteinMin: "Minimum", proteinBest: "Best for you", proteinMax: "Upper limit",
    proteinExplain: "Try not to go below {min} g a day. {rec} g suits your goal best, and going above {max} g brings no clear extra benefit for muscle.",
    perMeal: "That's about {n} g of protein per meal if you eat 4 meals.",
    proteinExample: "For reference: 150 g of chicken breast has 46 g of protein, 3 eggs have 19 g, and a cup of Greek yogurt has 17 g.",
    carbsFat: "Carbs & fat", fatRange: "between {min} and {max} g", carbsRest: "the rest of your calories",
    howCalc: "How did we calculate this?",
    calcLine1: "Resting burn (BMR): {bmr} kcal",
    calcLine2: "× your activity factor {f} = daily burn (TDEE): {tdee} kcal",
    calcLine3_cut: "− 20% to lose fat = {cal} kcal", calcLine3_maintain: "No change = {cal} kcal", calcLine3_bulk: "+ 10% to build muscle = {cal} kcal",
    yourInfo: "Your info", saveAndCalc: "Calculate my needs",
    howTo: "How to do it", tipTitle: "Tip", watchVideo: "Watch a video on YouTube", primaryMuscles: "Main muscle", secondaryMuscles: "Also works",
    front: "Front", back: "Back", noGuide: "There's no written guide for an exercise you added yourself, but you can watch a video.", close: "Close",
    mu_chest: "Chest", mu_shoulders: "Shoulders", mu_rear_delts: "Rear delts", mu_traps: "Traps", mu_biceps: "Biceps", mu_triceps: "Triceps",
    mu_forearms: "Forearms", mu_lats: "Lats", mu_lower_back: "Lower back", mu_abs: "Abs", mu_glutes: "Glutes", mu_quads: "Quads",
    mu_hamstrings: "Hamstrings", mu_calves: "Calves",
    findFriends: "Search by name or username", follow: "Follow", following: "Following", followsYou: "Follows you",
    followers: "followers", followingCount: "following", workoutsCount: "workouts", feedTitle: "Latest workouts",
    feedEmpty: "No workouts yet. Follow your friends to see their workouts here, and yours will show up for them.",
    shareHandle: "Share your username", shareText: "Follow me on FitPlan: @{u}", copied: "Copied", you: "You",
    setsLabel: "sets", volumeLabel: "kg total", exercisesLabel: "exercises", best: "best",
    todayRel: "Today", yesterdayRel: "Yesterday", daysAgo: "{n} days ago", privateProfile: "This account is private; workouts are hidden.",
    socialSettings: "Community & privacy", usernameLabel: "Username", privateLabel: "Private account",
    privateHint: "When on, nobody but you can see your workouts.", noResults: "No one found", noWorkoutsYet: "No workouts logged yet",
    perSide: "per side", barNote: "on a 20 kg bar", underBar: "Less than the bar itself (20 kg)",
    enterWeight: "Enter a weight to see the plates", approx: "closest match", noPlates: "Empty bar",
    greeting: "Hi {name}",
    tabSearch: "Search", tabSaved: "My meals", tabQuick: "Quick", addTo: "Add to",
    savedMeals: "Saved meals", noSavedMeals: "No saved meals yet. Tap next to any meal you've logged to save it.",
    items: "items", recipes: "My recipes", noRecipes: "Build a recipe from its ingredients (like your home kabsa) and we'll work out the calories per serving.",
    newRecipe: "+ New recipe", addServing: "+ Serving", perServing: "per serving", servings: "Servings",
    cookedWeight: "Weight after cooking (optional, g)", cookedHint: "Cooking changes weight (rice absorbs water, meat shrinks). If you know the cooked weight, the numbers are more accurate.",
    ingredients: "Ingredients", addIngredient: "Search for an ingredient to add…", saveRecipe: "Save recipe", recipeTotal: "Total",
    quickHint: "Eating out and roughly know the calories? Enter them directly.", quickName: "What did you eat? (optional)",
    saveAsMeal: "Save as meal", mealName: "Meal name", copyYesterday: "Copy yesterday", copyMealYesterday: "Copy from yesterday",
    nothingToCopy: "Nothing to copy from yesterday", copiedN: "Copied {n}", yourMeals: "Your meals",
    water: "Water", ml: "ml", glass: "glass", bottle: "bottle", waterGoalDone: "Goal reached today",
    adaptiveTitle: "Your real burn", adaptiveIntro: "The formula is a general estimate. Log your weight and food, and we'll measure your actual burn from your own data and adjust your calories.",
    todayWeight: "Today's weight (kg)", logWeight: "Log", weighIns: "Weigh-ins", loggedDays: "Days with food logged", periodDays: "Period (days)",
    adaptiveCollecting: "We need a bit more data. Weigh yourself in the morning before eating, and log all your food.",
    adaptiveReady: "Based on your data, your real daily burn is about <b>{est}</b> kcal (the formula said {formula}). You've averaged {avg} kcal and your weight is changing {weekly} kg per week.",
    applyCalories: "Apply: {cal} kcal per day", appliedLabel: "Applied ✓ your numbers come from your own data", backToFormula: "Back to the formula",
    measuredBadge: "From your data",
    m_chest: "Chest", m_back: "Back", m_shoulders: "Shoulders", m_legs: "Legs", m_arms: "Arms", m_biceps: "Biceps", m_triceps: "Triceps", m_forearms: "Forearms", m_core: "Core", m_cardio: "Cardio", m_other: "Other", todayTag: "Today",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    dayOrder: [0, 1, 2, 3, 4, 5, 6],
    daysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    musclesTitle: "Your muscles this week", musclesWeekOf: "Week of {d}", musclesTrained: "You trained {n} of {m} muscles",
    st_none: "Not trained", st_low: "Low", st_close: "Close", st_good: "Ideal", st_high: "A lot",
    setsShort: "sets", idealSets: "Aim for 10 to 20 sets per muscle per week. Helper muscles count as half a set.",
    musclesFocus: "Give these some work next session: {list}", musclesNone: "Log a workout this week and your muscles light up here.",
    thisWeek: "This week", prevWeek: "Previous week", nextWeek: "Next week",
    strengthTitle: "Strength by muscle", strengthSub: "Last 8 weeks", strengthNone: "Log the same exercise in two different weeks to see that muscle's trend.",
    strengthNote: "Each exercise is measured against your first session; a muscle is the average of its exercises.",
    progressTab: "Progress", progressTitle: "Your progress",
    adherenceTitle: "Workout consistency", adherenceThisWeek: "This week: {done} of {planned}", adherenceNoPlan: "Make a workout plan to track consistency.",
    adherenceWait: "Your score appears after your first full week.", last4Weeks: "Last 4 weeks",
    weightTitle: "Weekly weight", weightNone: "Log your weight under Targets to see it here.", latestWeight: "Latest weight",
    changeOverWeeks: "Change over {n}", perWeekShort: "per week", weeklyAvgNote: "Each bar is your average weight that week",
    nutritionTitle: "Calories and protein", last7: "Last 7 days", avgCalories: "Average calories", avgProtein: "Average protein",
    daysOnTarget: "{n} of {m} on target", nutritionNone: "Log your food to see it here.", targetLine: "The line is your target",
    liftsTitle: "Strength progress", liftsNone: "Log the same exercise twice to see its progress.", liftsNote: "By estimated one-rep max",
    mpTitle: "Meal planner", mpDesc: "A full day of meals sized to your calories and protein, from food you like and within your budget.",
    mpMake: "Make me a plan", mpAnother: "Another plan", mpLogAll: "Log plan for this day", mpLogged: "Plan added to your meals",
    mpPrefs: "Preferences", mpBudget: "Budget", budget1: "Low", budget2: "Medium", budget3: "Any",
    mpBudgetNote: "Approximate: prices vary by country.", mpFoodsLabel: "Foods", mpPrefsHint: "Tap once = like, twice = avoid, three times = neutral.",
    mpLike: "Like", mpAvoid: "Avoid", mpSwap: "Swap", mpSwapTitle: "Swaps: {name}", mpSwapProtein: "About the same protein",
    mpSwapKcal: "About the same calories", mpNoSwaps: "No swaps fit your preferences.", mpNeedProfile: "Fill in your info on the Profile page first.",
    mpDayTotal: "Plan total", mpRole_protein: "Protein", mpRole_carb: "Carbs", mpRole_veg: "Vegetables", mpRole_fat: "Fats", mpRole_fruit: "Fruit", mpClear: "Hide plan",
    workoutSaved: "Nice work! Workout saved", yourWeek: "Your week", trainingDays: "training days", editDay: "Edit", doneEditing: "Done",
    workoutN: "Workout {n}", tapDay: "Tap a day to jump to it",
  },
};

// ---------------------------------------------------------------- storage (safe)
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

// ---------------------------------------------------------------- state
const state = {
  lang: store.get("lang") || (/^ar\b/i.test(navigator.language) ? "ar" : "en"),
  theme: store.get("theme") || (window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark"),
  token: store.get("token"),
  tab: "today",
  // the landing page's "Start your plan" opens sign-up (/?signup), its "Sign in" opens sign-in (/?login)
  authMode: new URLSearchParams(location.search).has("signup") ? "register" : "login",
  editDay: null,
  // today's "machine taken" swaps: { "<date>:<plan exercise id>": swap }
  swaps: (() => { try { return JSON.parse(localStorage.getItem("swaps")) || {}; } catch { return {}; } })(),
  profileTab: "progress", // progress | targets | settings
  muscleWeeksAgo: 0,
  mealPlan: (() => { try { return JSON.parse(localStorage.getItem("mealPlan")); } catch { return null; } })(),
  user: null,
  foodDay: localISO(),
  foodQuery: "",
  selectedFood: null,
  progressKey: null,
  planMode: null, // null = editor, "choose" = pick how to (re)start
  pickedDays: [],
  foodTab: "search", // search | saved | quick
};
let exercisesCache = null;

const t = (k) => I18N[state.lang][k] ?? k;
// A row of small facts, spaced apart (instead of joining them with dots).
const meta = (...parts) => `<span class="meta">${parts.filter(Boolean).map((p) => `<span>${p}</span>`).join("")}</span>`;
const tf = (k, vars) => t(k).replace(/\{(\w+)\}/g, (_, v) => vars[v]);
const isAr = () => state.lang === "ar";
// The comma between items: "،" in Arabic, ", " in English.
const sep = () => (isAr() ? "، " : ", ");

// A number with its word in the right form. Arabic has more forms than English:
// 1 مجموعة وحدة, 2 مجموعتين, 3-10 مجموعات, 11+ مجموعة; English has 1 set, 2 sets.
// The browser's own plural rules (Intl.PluralRules) pick the form.
const PLURALS = {
  ar: {
    sets: { one: "مجموعة وحدة", two: "مجموعتين", few: "{n} مجموعات", other: "{n} مجموعة" },
    exercises: { one: "تمرين واحد", two: "تمرينين", few: "{n} تمارين", other: "{n} تمرين" },
    workouts: { one: "تمرين واحد", two: "تمرينين", few: "{n} تمارين", other: "{n} تمرين" },
    items: { one: "صنف واحد", two: "صنفين", few: "{n} أصناف", other: "{n} صنف" },
    servings: { one: "حصة وحدة", two: "حصتين", few: "{n} حصص", other: "{n} حصة" },
    minutes: { one: "دقيقة", two: "دقيقتين", few: "{n} دقايق", other: "{n} دقيقة" },
    days: { one: "يوم واحد", two: "يومين", few: "{n} أيام", other: "{n} يوم" },
    trainingDays: { one: "يوم تمرين واحد", two: "يومين تمرين", few: "{n} أيام تمرين", other: "{n} يوم تمرين" },
    weeks: { one: "أسبوع", two: "أسبوعين", few: "{n} أسابيع", other: "{n} أسبوع" },
    messages: { zero: "ولا رسالة", one: "رسالة وحدة", two: "رسالتين", few: "{n} رسائل", other: "{n} رسالة" },
    daysAgo: { two: "من يومين", few: "قبل {n} أيام", other: "قبل {n} يوم" },
  },
  en: {
    sets: { one: "{n} set", other: "{n} sets" },
    exercises: { one: "{n} exercise", other: "{n} exercises" },
    workouts: { one: "{n} workout", other: "{n} workouts" },
    items: { one: "{n} item", other: "{n} items" },
    servings: { one: "{n} serving", other: "{n} servings" },
    minutes: { one: "{n} min", other: "{n} min" },
    days: { one: "{n} day", other: "{n} days" },
    trainingDays: { one: "{n} training day", other: "{n} training days" },
    weeks: { one: "{n} week", other: "{n} weeks" },
    messages: { one: "{n} message", other: "{n} messages" },
    daysAgo: { one: "{n} day ago", other: "{n} days ago" },
  },
};
const pluralRules = {};
function cnt(n, key) {
  const lang = state.lang;
  pluralRules[lang] ??= new Intl.PluralRules(lang);
  const forms = PLURALS[lang][key];
  const form = forms[pluralRules[lang].select(n)] ?? forms.other;
  return form.replace("{n}", num(n));
}
const nm = (obj, base = "name") => (isAr() ? obj[`${base}_ar`] : obj[`${base}_en`]);
// Numbers always use Western digits (0-9), in Arabic too.
const NUMBER_FORMAT = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const num = (n) => NUMBER_FORMAT.format(n);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function localISO(d = new Date()) {
  const x = new Date(d);
  x.setMinutes(x.getMinutes() - x.getTimezoneOffset());
  return x.toISOString().slice(0, 10);
}
const pyWeekday = (iso) => (new Date(iso + "T12:00:00").getDay() + 6) % 7; // JS Sun=0 -> Python Mon=0

// ---------------------------------------------------------------- api
// Requests in flight; forms being submitted wait for them (see the submit guard below).
let inflight = 0;
const busyForms = new Set();
function releaseForms() {
  if (inflight) return;
  busyForms.forEach((f) => delete f.dataset.busy);
  busyForms.clear();
}

async function api(path, opts = {}) {
  inflight++;
  try { return await request(path, opts); } finally { inflight--; releaseForms(); }
}

// Server messages the app shows in the user's language (the server always answers in English).
const SERVER_MESSAGES = {
  "Too many tries. Wait a few minutes and try again.": "tooManyTries",
  "Password is too long": "pwTooLong",
  "Password is too easy to guess": "pwWeak",
  "New password is the same as the old one": "pwSame",
  "Invalid email or password": "badLogin",
  "Wrong password": "wrongPassword",
  "Wrong or expired code": "wrongCode",
  "Username already taken": "usernameTaken",
  "Email already registered": "emailTaken",
  "Email or username already taken": "emailOrUsernameTaken",
  "Password reset by email isn't set up yet": "emailNotSetUp",
};
const serverMessage = (msg) => {
  const clean = String(msg ?? "").replace(/^Value error, /, "");
  return SERVER_MESSAGES[clean] ? t(SERVER_MESSAGES[clean]) : clean;
};

async function request(path, { method = "GET", body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  let res;
  try {
    res = await fetch(path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    // fetch only rejects when the request never got an answer: offline, DNS, dropped connection
    throw new Error(t(navigator.onLine === false ? "offline" : "network"));
  }
  if (res.status === 401 && state.token) { logout(); throw new Error("unauthorized"); }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = data?.detail;
    const msg = Array.isArray(detail) ? detail.map((d) => serverMessage(d.msg)).join(sep())
      : detail ? serverMessage(detail) : t(res.status >= 500 ? "serverError" : "error");
    const err = new Error(msg); err.status = res.status; throw err;
  }
  return data;
}

// A double tap on a save button would send the form twice. Ignore a submit while that form's
// requests are still in flight; the guard lifts as soon as they finish.
document.addEventListener("submit", (ev) => {
  const form = ev.target;
  if (form.dataset.busy) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
  form.dataset.busy = "1";
  busyForms.add(form);
  setTimeout(releaseForms, 0); // handlers that make no request release right away
}, true);

// Confetti from both bottom corners when a workout is saved (in the app's own colours).
// Plain canvas, no library; skipped when the user prefers reduced motion.
function celebrate() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const css = getComputedStyle(document.documentElement);
  const colors = ["--accent", "--protein", "--carbs", "--water", "--accent"].map((v) => css.getPropertyValue(v).trim());
  const canvas = document.createElement("canvas");
  canvas.className = "confetti"; canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const W = innerWidth, H = innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr; ctx.scale(dpr, dpr);
  const pieces = [];
  for (const side of [0, 1]) {
    for (let i = 0; i < 70; i++) {
      const angle = (side ? 180 - 55 : 55) * (Math.PI / 180) + (Math.random() - 0.5) * 0.7;
      const speed = 9 + Math.random() * 9;
      pieces.push({
        x: side ? W : 0, y: H * 0.85,
        vx: Math.cos(angle) * speed, vy: -Math.sin(angle) * speed,
        w: 6 + Math.random() * 6, h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        color: colors[(Math.random() * colors.length) | 0],
      });
    }
  }
  const start = performance.now(), life = 2400;
  (function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = Math.max(0, 1 - Math.max(0, t - life * 0.6) / (life * 0.4));
    for (const p of pieces) {
      p.vy += 0.32; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)) + 1);
      ctx.restore();
    }
    if (t < life) requestAnimationFrame(frame); else canvas.remove();
  })(start);
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("show"), 2200);
}

// Switching language keeps you where you were: same tab, same place on the page.
async function setLang(lang) {
  const y = window.scrollY;
  state.lang = lang; store.set("lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.remove("lang-switch");
  void document.body.offsetWidth;  // restart the short fade
  document.body.classList.add("lang-switch");
  await (state.authMode === "recover" && !state.token ? renderRecover() : render());
  window.scrollTo(0, y);
  document.querySelector('[data-action="lang"]')?.focus({ preventScroll: true });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", state.theme === "light" ? "#eceeeb" : "#1b1f22");
}

function toggleTheme() {
  state.theme = state.theme === "light" ? "dark" : "light";
  store.set("theme", state.theme);
  applyTheme(); render();
}

function logout() {
  state.token = null; state.user = null; store.del("token");
  state.notifLoaded = false; state.notifUnread = 0;
  render();
}

// ---------------------------------------------------------------- icons
const ICONS = {
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/></svg>',
  mark: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="9" width="3" height="6" rx="1"/><rect x="5.5" y="7" width="3" height="10" rx="1"/><rect x="15.5" y="7" width="3" height="10" rx="1"/><rect x="19" y="9" width="3" height="6" rx="1"/><rect x="8.5" y="11" width="7" height="2" rx="1"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/></svg>',
  food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8M3 3v8a2 2 0 0 0 2 2M17 21V3c2 0 4 2 4 6s-2 5-4 5"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.6 2.2c.3 3-1.4 4.7-3 6.4C8 10.3 6.5 12 6.5 14.7A5.5 5.5 0 0 0 12 20.5a5.5 5.5 0 0 0 5.5-5.6c0-2-.9-3.6-2-5-.2 1.3-.9 2.3-2 2.8.6-3.6-.2-7.4-.9-10.5z"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
  hourglass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/></svg>',
  coach: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/></svg>',
  social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14.6c2.6-.3 4.6 1.4 5.5 4.4"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
};

// ---------------------------------------------------------------- layout
const $app = document.getElementById("app");

const brand = () => `<div class="brand"><span class="brand-mark">${ICONS.mark}</span><span>Fit<b>Plan</b></span></div>`;
const topActions = () => `<div class="top-actions">
    ${state.token ? `<button class="round-btn bell" data-action="notifications" aria-label="${t("notifications")}">${ICONS.bell}<span class="badge" id="notif-badge"${state.notifUnread ? "" : " hidden"}>${num(Math.min(state.notifUnread, 99))}</span></button>` : ""}
    <button class="round-btn" data-action="theme" title="${t("theme")}" aria-label="${t("theme")}">${state.theme === "light" ? ICONS.moon : ICONS.sun}</button>
    <button class="round-btn lang-btn" data-action="lang" lang="${isAr() ? "en" : "ar"}" aria-label="${t("switchLang")}">${isAr() ? "English" : "العربية"}</button>
  </div>`;

function header() {
  return `<div class="topbar" id="topbar">${brand()}${topActions()}</div>`;
}

// The top bar stays at the top while scrolling; once the page moves under it, it gets a line below it.
function markStuck() { document.getElementById("topbar")?.classList.toggle("stuck", window.scrollY > 8); }
window.addEventListener("scroll", markStuck, { passive: true });

function nav() {
  return `<nav class="nav"><div class="nav-inner">
    ${["today", "plan", "food", "coach", "social", "profile"].map((k) => `
      <button class="${state.tab === k ? "active" : ""}" data-tab="${k}">${ICONS[k]}<span>${t(k)}</span>${k === "social" ? `<i class="nav-dot" id="nav-dot"${state.notifUnread ? "" : " hidden"}></i>` : ""}</button>`).join("")}
  </div></nav>`;
}

async function render() {
  applyTheme();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  if (!state.token) return renderAuth();
  try {
    if (!state.user) state.user = await api("/api/auth/me");
    const views = { today: viewToday, plan: viewPlan, food: viewFood, coach: viewCoach, social: viewSocial, profile: viewProfile };
    const body = await views[state.tab]();
    $app.innerHTML = `<div class="shell">${header()}${body}</div>${nav()}`;
    afterRender[state.tab]?.();
    markStuck();
    if (!state.notifLoaded) { state.notifLoaded = true; loadNotifications(); }
  } catch (e) {
    if (e.message !== "unauthorized") $app.innerHTML = `<div class="shell">${header()}<div class="card error">${esc(e.message)}</div></div>${nav()}`;
  }
}

// ---------------------------------------------------------------- auth
const ARABIC_LETTERS = /[\u0600-\u06FF]/;

function renderAuth() {
  if (state.authMode === "recover") return renderRecover();
  const reg = state.authMode === "register";
  $app.innerHTML = `<div class="shell"><div style="display:flex;justify-content:flex-end">${topActions()}</div>
    <div class="auth">
      ${brand()}
      <section class="board auth-board">
        <h1 class="board-title">${t("tagline")}</h1>
        <div class="tally" aria-hidden="true">${[3, 4, 3, 4].map((n, g) => `<span>${Array.from({ length: n }, (_, i) => `<i class="${g < 2 || (g === 2 && i < 1) ? "on" : ""}"></i>`).join("")}</span>`).join("")}</div>
      </section>
      <form id="auth-form" class="auth-form">
        ${reg ? `<div class="field"><label>${t("name")}</label><input class="input" name="name" required maxlength="80" autocomplete="name"></div>` : ""}
        <div class="field"><label>${t("email")}</label><input class="input" name="email" type="email" required autocomplete="email" dir="ltr"></div>
        <div class="field"><label for="auth-pw">${t("password")}</label>
          <div class="pw-wrap" dir="ltr"><input class="input" id="auth-pw" name="password" type="password" required minlength="${reg ? 8 : 1}" autocomplete="${reg ? "new-password" : "current-password"}" dir="ltr">
            <button type="button" class="pw-toggle" data-action="toggle-pw" aria-pressed="false">${t("showPassword")}</button></div>
          <p class="pw-warn" id="pw-warn" hidden>${t("arabicPassword")}</p>
          ${reg ? "" : `<button type="button" class="link forgot-link" data-action="auth-recover">${t("forgotPassword")}</button>`}</div>
        <div class="error" id="auth-error"></div>
        <button class="btn block" type="submit">${reg ? t("register") : t("login")}</button>
        ${reg ? `<p class="sub legal-line">${legalLinks("agreeTerms")}</p>` : ""}
      </form>
      <div class="switch">${reg ? t("haveAccount") : t("noAccount")}
        <button class="link" data-action="auth-switch">${reg ? t("login") : t("register")}</button></div>
    </div></div>`;
  // A password typed on the Arabic keyboard layout looks the same as dots, so warn about it.
  document.getElementById("auth-pw").addEventListener("input", (ev) => {
    document.getElementById("pw-warn").hidden = !ARABIC_LETTERS.test(ev.target.value);
  });
  document.getElementById("auth-form").onsubmit = async (ev) => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target));
    f.email = f.email.trim();
    try {
      const res = await api(`/api/auth/${reg ? "register" : "login"}`, { method: "POST", body: f });
      state.token = res.access_token; store.set("token", res.access_token);
      state.tab = reg ? "profile" : "today";
      await render();
    } catch (e) { document.getElementById("auth-error").textContent = e.message; }
  };
}

// A forgotten password, in two steps: the email (a 6-digit code goes there), then the code and a new password.
async function requestResetCode(email) {
  await api("/api/auth/forgot", { method: "POST", body: { email, lang: state.lang } });
  state.resetEmail = email.toLowerCase();
}

function renderRecover() {
  const step2 = Boolean(state.resetEmail);
  $app.innerHTML = `<div class="shell"><div style="display:flex;justify-content:flex-end">${topActions()}</div>
    <div class="auth">
      ${brand()}
      <h1 class="recover-title">${t("recoverTitle")}</h1>
      ${step2 ? `
      <p class="sub">${tf("codeSentTo", { email: `<bdi dir="ltr"><b>${esc(state.resetEmail)}</b></bdi>` })}</p>
      <form id="reset-form" class="auth-form">
        <div class="field"><label for="rc-code">${t("resetCode")}</label><input class="input code-input" id="rc-code" name="code" required minlength="6" maxlength="7" inputmode="numeric" autocomplete="one-time-code" dir="ltr" placeholder="000000"></div>
        <div class="field"><label for="rc-pw">${t("newPassword")}</label><input class="input" id="rc-pw" name="new_password" type="password" required minlength="8" maxlength="128" autocomplete="new-password" dir="ltr">
          <p class="pw-warn" id="pw-warn" hidden>${t("arabicPassword")}</p></div>
        <div class="error" id="auth-error"></div>
        <button class="btn block" type="submit">${t("setNewPassword")}</button>
      </form>
      <div class="switch"><button class="link" data-action="resend-code">${t("resendCode")}</button></div>
      <div class="switch"><button class="link" data-action="change-email">${t("changeEmail")}</button></div>` : `
      <p class="sub">${t("recoverHint")}</p>
      <form id="forgot-form" class="auth-form">
        <div class="field"><label for="rc-email">${t("email")}</label><input class="input" id="rc-email" name="email" type="email" required autocomplete="email" dir="ltr"></div>
        <div class="error" id="auth-error"></div>
        <button class="btn block" type="submit">${t("sendCode")}</button>
      </form>`}
      <div class="switch"><button class="link" data-action="auth-login">${t("backToLogin")}</button></div>
    </div></div>`;
  const showError = (e) => { document.getElementById("auth-error").textContent = e.message; };
  if (!step2) {
    document.getElementById("forgot-form").onsubmit = async (ev) => {
      ev.preventDefault();
      try { await requestResetCode(ev.target.email.value.trim()); renderRecover(); } catch (e) { showError(e); }
    };
    return;
  }
  document.getElementById("rc-code").focus();
  document.getElementById("rc-pw").addEventListener("input", (ev) => {
    document.getElementById("pw-warn").hidden = !ARABIC_LETTERS.test(ev.target.value);
  });
  document.getElementById("reset-form").onsubmit = async (ev) => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(ev.target));
    try {
      const res = await api("/api/auth/reset", { method: "POST", body: { ...f, email: state.resetEmail } });
      state.token = res.access_token; store.set("token", res.access_token);
      state.authMode = "login"; state.tab = "today"; state.resetEmail = null;
      await render();
      toast(t("passwordReset"));
    } catch (e) { showError(e); }
  };
}

const legalLinks = (key) => tf(key, {
  terms: `<a href="/welcome/terms.html" target="_blank" rel="noopener">${t("termsLink")}</a>`,
  privacy: `<a href="/welcome/privacy.html" target="_blank" rel="noopener">${t("privacyLink")}</a>`,
});

// ---------------------------------------------------------------- today
function ring(value, target) {
  const r = 60, c = 2 * Math.PI * r;
  const pct = target ? Math.min(value / target, 1) : 0;
  const color = target && value > target * 1.05 ? "var(--danger)" : "var(--ink)";
  return `<svg width="140" height="140" viewBox="0 0 140 140">
    <circle cx="70" cy="70" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="11"/>
    <circle cx="70" cy="70" r="${r}" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}"/></svg>`;
}

function bar(label, value, target, color) {
  const pct = target ? Math.min((value / target) * 100, 100) : 0;
  return `<div><div class="bar-label"><span>${label}</span><span><bdi dir="ltr">${num(Math.round(value))} / ${num(target)}</bdi> ${t("g")}</span></div>
    <div class="bar"><i style="width:${pct}%;background:${color}"></i></div></div>`;
}

function nutritionCard(n) {
  if (!n.targets) {
    return `<div class="card"><h2>${t("nutritionToday")}</h2><p class="sub">${t("setupProfile")}</p>
      <button class="btn ghost" data-tab="profile">${t("goProfile")}</button></div>`;
  }
  const left = n.remaining.calories;
  return `<div class="card"><div class="card-head"><h2 style="margin:0">${t("nutritionToday")}</h2>
      ${state.tab === "food" ? "" : `<button class="btn small ghost" data-tab="food">+ ${t("addFood")}</button>`}</div>
    <div class="macros">
      <div class="ring-wrap">${ring(n.totals.calories, n.targets.calories)}
        <div class="ring-center"><div class="big">${num(Math.abs(Math.round(left)))}</div>
        <div class="small">${t("kcal")} ${left >= 0 ? t("remaining") : t("over")}</div></div></div>
      <div class="bars">
        ${bar(t("protein"), n.totals.protein, n.targets.protein_g, "var(--protein)")}
        ${bar(t("carbs"), n.totals.carbs, n.targets.carbs_g, "var(--carbs)")}
        ${bar(t("fat"), n.totals.fat, n.targets.fat_g, "var(--fat)")}
      </div>
    </div></div>`;
}

function topReps(reps) {
  const m = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(reps);
  return m ? Number(m[2] || m[1]) : "";
}

function stepper(name, value, step, placeholder, decimal) {
  return `<div class="stepper">
    <button type="button" data-step="${-step}" aria-label="−">−</button>
    <input type="number" name="${name}" value="${value}" placeholder="${placeholder}" min="0" step="${decimal ? 0.5 : 1}" inputmode="${decimal ? "decimal" : "numeric"}">
    <button type="button" data-step="${step}" aria-label="+">+</button>
  </div>`;
}

// Today's session as a gym chalkboard. `groups` = sets per exercise: one chalk mark per set,
// a gap between exercises. Marks fill in as you tick sets below.
function sessionHead(title, sub, done, groups = []) {
  const total = groups.reduce((a, b) => a + b, 0);
  const tally = total ? `<div class="board-tally">
      <div class="tally" aria-hidden="true">${groups.map((n) => `<span>${"<i></i>".repeat(n)}</span>`).join("")}</div>
      ${done ? "" : `<div class="tally-count" dir="ltr"><b id="sets-count">${num(0)}</b> / ${num(total)}</div>`}
    </div>` : "";
  return `<section class="board ${done ? "is-done" : ""}">
    <div class="board-label">${t("todaysWorkout")}${done ? ` <span class="board-done">${ICONS.check}${t("done")}</span>` : ""}</div>
    <div class="board-title">${title}</div>
    <div class="board-sub">${sub}</div>
    ${tally}
  </section>`;
}

function workoutCard(w) {
  if (w.is_rest_day) {
    return `${sessionHead(t("restDay"), t("restText"), w.logged)}
      <div style="margin:14px 0 26px"><button class="btn ghost small" data-tab="plan">${t("plan")}</button></div>`;
  }
  const d = w.day;
  const totalSets = d.exercises.reduce((n, e) => n + e.sets, 0);
  const head = sessionHead(esc(nm(d, "title")), `${cnt(d.exercises.length, "exercises")}${sep()}${cnt(totalSets, "sets")}`,
    w.logged, d.exercises.map((e) => e.sets));
  if (!d.exercises.length) {
    return `${head}<div class="card" style="margin-top:16px"><p class="empty">${t("emptyDay")}</p>
      <button class="btn ghost small" data-tab="plan">${t("plan")}</button></div>`;
  }
  return `${head}<div class="card log-card">
    ${w.logged ? "" : `<p class="tip">${t("tapCheck")}</p>`}
    <form id="log-form">
      ${d.exercises.map((e, idx) => {
        const last = e.last_sets.length ? `${t("last")}: <bdi dir="ltr">${e.last_sets.map((s) => `${s.weight_kg}×${s.reps}`).join("  ")}</bdi>` : "";
        const next = e.suggested_weight_kg != null ? `${t("tryWeight")} <b>${num(e.suggested_weight_kg)} ${t("kg")}</b>` : "";
        const rows = Array.from({ length: e.sets }, (_, i) => `
          <div class="set-row" data-ex="${e.exercise_key}" data-set="${i + 1}">
            <span class="n">${num(i + 1)}</span>
            ${stepper(`w-${e.exercise_key}-${i + 1}`, e.suggested_weight_kg ?? "", e.per_hand ? 2 : 2.5, t("kg"), true)}
            ${stepper(`r-${e.exercise_key}-${i + 1}`, topReps(e.reps), 1, t("reps"), false)}
            <button type="button" class="check" data-action="toggle-set" aria-label="done">${ICONS.check}</button>
          </div>`).join("");
        return `<div class="ex">
          <div class="ex-head"><span class="ex-no">${num(idx + 1)}</span><button type="button" class="ex-name linkish" data-action="guide" data-key="${e.exercise_key}">${esc(nm(e))}<span class="info">i</span></button><span class="ex-meta"><bdi dir="ltr">${num(e.sets)} × ${esc(e.reps)}</bdi></span></div>
          ${e.swapped_from ? `<div class="swapped">${tf("swappedFrom", { name: esc(nm(e.swapped_from)) })}${e.suggested_weight_kg ? ` <span class="muted">${tf("startWith", { w: num(e.suggested_weight_kg), kg: t("kg") })}${e.per_hand ? ` ${t("perHand")}` : ""}</span>` : ""}
            <button type="button" class="link" data-action="swap-undo" data-id="${e.id}">${t("undoSwap")}</button></div>`
            : w.logged ? "" : `<button type="button" class="busy-btn" data-action="busy" data-id="${e.id}">${ICONS.swap}${t("busy")}</button>`}
          ${last ? `<div class="hint">${meta(last, next)}</div>` : ""}
          ${BARBELL_EXERCISES.has(e.exercise_key) ? `<div class="barbell" data-key="${e.exercise_key}">${barbellView(e.suggested_weight_kg)}</div>` : ""}
          <div class="set-head"><span></span><span>${t("kg")}</span><span>${t("reps")}</span><span></span></div>
          ${rows}
        </div>`;
      }).join("")}
      <button class="btn block" type="submit" style="margin-top:6px">${t("saveWorkout")}</button>
    </form></div>`;
}

// ---------------------------------------------------------------- plate calculator
const BARBELL_EXERCISES = new Set(["squat", "front_squat", "deadlift", "sumo_deadlift", "rack_pull", "bench_press", "incline_bench_press", "decline_bench_press", "close_grip_bench", "overhead_press", "barbell_row", "romanian_deadlift", "good_morning", "hip_thrust", "barbell_shrug", "barbell_curl"]);
const BAR_KG = 20;
const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
const PLATE_SIZE = { 25: [9, 52], 20: [8, 52], 15: [7, 44], 10: [6, 36], 5: [5, 26], 2.5: [4, 20], 1.25: [3, 16] };

function platesPerSide(total) {
  let rest = (total - BAR_KG) / 2;
  const plates = [];
  for (const p of PLATES) {
    while (rest >= p - 1e-9) { plates.push(p); rest -= p; }
  }
  return { plates, exact: rest < 0.01 };
}

function barbellView(weight) {
  const w = Number(weight);
  const emptyBar = `<svg viewBox="0 0 150 56" aria-hidden="true" style="opacity:.45"><rect class="bar-steel" x="0" y="26" width="150" height="4" rx="2"/><rect class="bar-steel" x="50" y="20" width="6" height="16" rx="1.5"/></svg>`;
  if (!w) return `${emptyBar}<div class="plates-text">${t("enterWeight")}</div>`;
  if (w < BAR_KG) return `${emptyBar}<div class="plates-text">${t("underBar")}</div>`;
  const { plates, exact } = platesPerSide(w);
  let x = 58;
  const shapes = plates.map((p) => {
    const [width, height] = PLATE_SIZE[p];
    const cls = p >= 10 ? `plate-${p}` : p === 5 ? "plate-5" : "plate-small";
    const rect = `<rect class="${cls}" x="${x}" y="${28 - height / 2}" width="${width}" height="${height}" rx="2"/>`;
    x += width + 2;
    return rect;
  }).join("");
  const svg = `<svg viewBox="0 0 150 56" aria-hidden="true">
    <rect class="bar-steel" x="0" y="26" width="150" height="4" rx="2"/>
    <rect class="bar-steel" x="50" y="20" width="6" height="16" rx="1.5"/>${shapes}</svg>`;
  const label = plates.length ? plates.join(" + ") : t("noPlates");
  return `${svg}<div class="plates-text"><b dir="ltr">${label}</b>${plates.length ? t("perSide") + sep() : ""}${t("barNote")}${exact ? "" : `${sep()}${t("approx")}`}</div>`;
}

function updateBarbell(key, weight) {
  const el = document.querySelector(`.barbell[data-key="${key}"]`);
  if (el) el.innerHTML = barbellView(weight);
}

function updateSetsCount() {
  const all = document.querySelectorAll(".set-row").length;
  const done = document.querySelectorAll(".set-row.done").length;
  const label = document.getElementById("sets-count");
  if (label) label.textContent = num(done);
  // marks follow the set rows in order, so a ticked set lights its own mark
  const marks = document.querySelectorAll(".tally i");
  document.querySelectorAll(".set-row").forEach((row, i) => marks[i]?.classList.toggle("on", row.classList.contains("done")));
}

// Changing a set's weight fills the same weight into the later, unticked sets of that exercise.
document.addEventListener("input", (ev) => {
  const input = ev.target;
  if (!input.name?.startsWith("w-")) return;
  const row = input.closest(".set-row");
  if (!row) return;
  updateBarbell(row.dataset.ex, input.value);
  let next = row.nextElementSibling;
  while (next?.classList.contains("set-row")) {
    if (!next.classList.contains("done")) next.querySelector('input[name^="w-"]').value = input.value;
    next = next.nextElementSibling;
  }
});

// ---------------------------------------------------------------- rest timer
const REST_SECONDS = 90;
const timer = { left: 0, id: null };

function startRest(seconds = REST_SECONDS) {
  timer.left = seconds;
  clearInterval(timer.id);
  timer.id = setInterval(tickRest, 1000);
  drawRest();
}

function tickRest() {
  timer.left -= 1;
  if (timer.left <= 0) {
    clearInterval(timer.id); timer.id = null;
    try { navigator.vibrate?.([200, 100, 200]); } catch { /* ignore */ }
    drawRest(true);
    setTimeout(() => { if (!timer.id) stopRest(); }, 4000);
    return;
  }
  drawRest();
}

function stopRest() {
  clearInterval(timer.id); timer.id = null;
  document.getElementById("rest-timer")?.remove();
}

function drawRest(finished = false) {
  let el = document.getElementById("rest-timer");
  if (!el) { el = document.createElement("div"); el.id = "rest-timer"; document.body.appendChild(el); }
  const m = Math.floor(Math.max(timer.left, 0) / 60), sec = String(Math.max(timer.left, 0) % 60).padStart(2, "0");
  el.className = `timer${finished ? " finished" : ""}`;
  el.innerHTML = finished
    ? `<span class="label" style="opacity:1">${t("restDone")}</span><button data-action="rest-stop">✕</button>`
    : `<span class="label">⏱ ${t("rest")}</span><span class="time" dir="ltr">${m}:${sec}</span>
       <button data-action="rest-add"><bdi dir="ltr">+30</bdi></button><button data-action="rest-stop" aria-label="stop">✕</button>`;
}

async function viewToday() {
  const day = localISO();
  const [w, n, water, st] = await Promise.all([api(`/api/workouts/today?day=${day}`), api(`/api/meals?day=${day}`), api(`/api/water?day=${day}`),
    api(`/api/streaks?today=${day}`).catch(() => null)]);
  applySwaps(w, day);
  state._today = w;
  const dateTxt = new Date().toLocaleDateString(isAr() ? "ar-SA-u-ca-gregory-nu-latn" : "en-US", { weekday: "long", day: "numeric", month: "long" });
  const workout = w.has_plan ? workoutCard(w)
    : `${sessionHead(t("noPlan"), "", false)}<div style="margin:14px 0 26px"><button class="btn" data-tab="plan">${t("createPlan")}</button></div>`;
  const chip = st?.me.days ? `<button class="streak-chip ${st.me.at_risk ? "risk" : ""}" data-tab="social">${flame(st.me.days)}
    <span>${st.me.at_risk ? meta(t("streakDaysLabel"), t("endsTonight")) : t("streakDaysLabel")}</span></button>` : "";
  return `<p class="sub greet">${meta(tf("greeting", { name: esc(state.user.name) }), dateTxt)}</p>
    ${nudgeBanner(st)}${chip}
    ${workout}${nutritionCard(n)}${waterCard(water, day)}`;
}

const afterRender = {
  coach() {
    const form = document.getElementById("coach-form");
    const box = form.querySelector("textarea");
    form.onsubmit = (ev) => { ev.preventDefault(); coachSend(box.value); };
    // Enter sends, Shift+Enter adds a new line (like most chat apps)
    box.onkeydown = (ev) => { if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); coachSend(box.value); } };
    scrollChat();
  },
  today() {
    const form = document.getElementById("log-form");
    if (!form) return;
    updateSetsCount();
    form.onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      // Save the sets you ticked; if you didn't tick any, save every filled-in set.
      const ticked = [...form.querySelectorAll(".set-row.done")];
      const rows = ticked.length ? ticked : [...form.querySelectorAll(".set-row")];
      const sets = [];
      for (const row of rows) {
        const key = row.dataset.ex, n = Number(row.dataset.set);
        const w = fd.get(`w-${key}-${n}`), r = fd.get(`r-${key}-${n}`);
        if (w !== "" && r !== "" && w != null && r != null) sets.push({ exercise_key: key, set_number: n, weight_kg: Number(w), reps: Number(r) });
      }
      if (!sets.length) return toast(t("fillSets"));
      try {
        await api("/api/workouts/logs", { method: "POST", body: { day: localISO(), plan_day_id: state._today.day.id, sets } });
        stopRest(); toast(t("workoutSaved")); celebrate(); render();
      } catch (e) { toast(e.message); }
    };
  },
  plan() {
    const sel = document.getElementById("progress-select");
    if (sel) sel.onchange = () => { state.progressKey = sel.value; render(); };
    const form = document.getElementById("custom-ex-form");
    if (form) form.onsubmit = async (ev) => {
      ev.preventDefault();
      try {
        await api("/api/exercises", { method: "POST", body: Object.fromEntries(new FormData(form)) });
        exercisesCache = null; toast(t("added")); render();
      } catch (e) { toast(e.message); }
    };
  },
  food() {
    const q = document.getElementById("food-q");
    if (q) {
      q.oninput = debounce(async () => { state.foodQuery = q.value; state.selectedFood = null; await refreshResults(); }, 250);
      refreshResults();
    }
    const dayInput = document.getElementById("food-day");
    if (dayInput) dayInput.onchange = () => { state.foodDay = dayInput.value || localISO(); render(); };
    bindSelectedFood();
    const quick = document.getElementById("quick-form");
    if (quick) quick.onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(quick);
      const body = { day: state.foodDay, meal_type: fd.get("meal_type"), name: fd.get("name") || "" };
      for (const k of ["calories", "protein", "carbs", "fat"]) body[k] = Number(fd.get(k)) || 0;
      try { await api("/api/meals/quick", { method: "POST", body }); toast(t("added")); render(); }
      catch (e) { toast(e.message); }
    };
    const custom = document.getElementById("custom-food-form");
    if (custom) custom.onsubmit = async (ev) => {
      ev.preventDefault();
      const f = Object.fromEntries(new FormData(custom));
      for (const k of ["calories", "protein", "carbs", "fat", "serving_g"]) f[k] = Number(f[k]);
      try {
        const food = await api("/api/foods", { method: "POST", body: f });
        toast(t("added")); state.selectedFood = food; render();
      } catch (e) { toast(e.message); }
    };
  },
  profile() {
    const pwForm = document.getElementById("password-form");
    if (pwForm) pwForm.onsubmit = async (ev) => {
      ev.preventDefault();
      try {
        const res = await api("/api/auth/password", { method: "POST", body: Object.fromEntries(new FormData(pwForm)) });
        state.token = res.access_token; store.set("token", res.access_token);
        pwForm.reset(); document.getElementById("password-error").textContent = "";
        toast(t("passwordChanged"));
      } catch (e) { document.getElementById("password-error").textContent = e.message; }
    };
    const delForm = document.getElementById("delete-form");
    if (delForm) delForm.onsubmit = async (ev) => {
      ev.preventDefault();
      const btn = document.getElementById("delete-btn");
      // two steps: the first tap arms the button, the second deletes
      if (!btn.classList.contains("armed")) { btn.classList.add("armed"); btn.textContent = t("deleteConfirm"); return; }
      try {
        await api("/api/auth/me", { method: "DELETE", body: Object.fromEntries(new FormData(delForm)) });
        logout();
        toast(t("accountDeleted"));
      } catch (e) {
        document.getElementById("delete-error").textContent = e.message;
        btn.classList.remove("armed"); btn.textContent = t("deleteAccount");
      }
    };
    const social = document.getElementById("social-form");
    if (social) social.onsubmit = async (ev) => {
      ev.preventDefault();
      const fd = new FormData(social);
      try {
        state.user = await api("/api/me/social", { method: "PATCH", body: { username: fd.get("username"), is_private: fd.get("is_private") === "on" } });
        toast(t("saved"));
      } catch (e) { toast(e.message); }
    };
    const form = document.getElementById("profile-form");
    if (form) form.onsubmit = async (ev) => {
      ev.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      for (const k of ["age", "height_cm", "weight_kg"]) f[k] = Number(f[k]);
      try {
        const first = !state._profile;
        await api("/api/profile", { method: "PUT", body: f });
        if (first) state.profileTab = "targets";
        toast(t("saved")); await render(); window.scrollTo({ top: 0, behavior: "smooth" });
      }
      catch (e) { toast(e.message); }
    };
  },
};

// ---------------------------------------------------------------- plan
const MUSCLES = ["chest", "back", "shoulders", "biceps", "triceps", "forearms", "legs", "core", "cardio", "arms", "other"];

function exerciseOptions() {
  const label = (e) => esc(isAr() ? e.ar : e.en);
  const custom = exercisesCache.filter((e) => e.custom);
  const groups = MUSCLES.map((m) => {
    const list = exercisesCache.filter((e) => !e.custom && e.muscle === m);
    return list.length ? `<optgroup label="${t("m_" + m)}">${list.map((e) => `<option value="${e.key}">${label(e)}</option>`).join("")}</optgroup>` : "";
  }).join("");
  const mine = custom.length ? `<optgroup label="${t("myExercises")}">${custom.map((e) => `<option value="${e.key}">${label(e)}</option>`).join("")}</optgroup>` : "";
  return `<option value="">${t("pickExerciseOpt")}</option>${mine}${groups}`;
}

function startChooser(hasPlan) {
  const L = I18N[state.lang];
  const n = state.pickedDays.length;
  return `<h1>${t("plan")}</h1><p class="sub">${t("howToStart")}</p>
    ${hasPlan ? `<p class="sub" style="color:var(--danger)">${t("replaceWarn")}</p>` : ""}
    <div class="card"><div class="choice-card"><div><h2 style="margin-bottom:4px">${t("templateTitle")}</h2><p class="sub">${t("templateDesc")}</p></div></div>
      <label>${t("chooseDays")}</label>
      <div class="days">${L.dayOrder.map((d) => `<button class="day-chip ${state.pickedDays.includes(d) ? "on" : ""}" data-action="pick-day" data-day="${d}">${L.days[d]}</button>`).join("")}</div>
      <button class="btn" data-action="generate" ${n < 2 || n > 6 ? "disabled" : ""}>${t("generate")}</button>
    </div>
    <div class="card"><div class="choice-card"><div><h2 style="margin-bottom:4px">${t("customTitle")}</h2><p class="sub">${t("customDesc")}</p></div></div>
      <button class="btn ghost" data-action="start-custom">${t("startCustom")}</button>
    </div>
    ${hasPlan ? `<button class="btn ghost block" data-action="cancel-edit">${t("cancel")}</button>` : ""}`;
}

function lineChart(points) {
  const W = 320, H = 150, P = 28;
  const vals = points.map((p) => p.estimated_1rm);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  const x = (i) => (points.length === 1 ? W / 2 : P + (i * (W - 2 * P)) / (points.length - 1));
  const y = (v) => (max === min ? H / 2 : H - P - ((v - min) / span) * (H - 2 * P));
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.estimated_1rm)}`).join(" ");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" direction="ltr">
    <line class="grid" x1="${P}" x2="${W - P}" y1="${H - P}" y2="${H - P}"/>
    <path class="line" d="${path}"/>
    ${points.map((p, i) => `<circle class="dot" cx="${x(i)}" cy="${y(p.estimated_1rm)}" r="4"><title>${p.day}: ${p.estimated_1rm}</title></circle>`).join("")}
    <text x="${P}" y="${H - 8}">${points[0].day.slice(5)}</text>
    ${points.length > 1 ? `<text x="${W - P}" y="${H - 8}" text-anchor="end">${points.at(-1).day.slice(5)}</text>` : ""}
    <text x="4" y="${y(max) + 4}">${max}</text>${max !== min ? `<text x="4" y="${y(min) + 4}">${min}</text>` : ""}
  </svg>`;
}

// Read-only day: what you'll do, at a glance. Editing controls only appear after "Edit".
function dayCard(d, usedDays, n) {
  if (state.editDay === d.id || !d.exercises.length) return dayEditor(d, usedDays, n);
  const L = I18N[state.lang];
  const isToday = d.weekday === pyWeekday(localISO());
  const sets = d.exercises.reduce((sum, e) => sum + e.sets, 0);
  const minutes = Math.max(10, Math.round((sets * 2.5) / 5) * 5); // ~2.5 min per set incl. rest
  const muscles = [...new Set(d.exercises.map((e) => e.muscle))];
  const items = d.exercises.map((e, i) => `
    <li class="pd-ex">
      <span class="pd-i" aria-hidden="true">${num(i + 1)}</span>
      <button class="pd-name linkish" data-action="guide" data-key="${e.exercise_key}">${esc(nm(e))}<span class="info">i</span></button>
      <span class="pd-sr"><bdi dir="ltr">${num(e.sets)} × ${esc(e.reps)}</bdi></span>
    </li>`).join("");
  return `<section class="card plan-day ${isToday ? "is-today" : ""}" id="day-${d.id}">
    <div class="pd-head">
      <span class="pd-num" aria-hidden="true">${num(n)}</span>
      <div class="pd-titles">
        <div class="pd-weekday">${L.days[d.weekday]}${isToday ? ` <span class="pill today">${t("todayTag")}</span>` : ""}</div>
        <h2 class="pd-title">${esc(dayTitle(d))}</h2>
      </div>
      <button class="btn small ghost" data-action="edit-day" data-id="${d.id}">${t("editDay")}</button>
    </div>
    <div class="pd-meta">${meta(cnt(d.exercises.length, "exercises"), cnt(sets, "sets"), `~${cnt(minutes, "minutes")}`)}</div>
    <div class="pd-muscles">${muscles.map((m) => `<span class="muscle-chip">${t("m_" + m)}</span>`).join("")}</div>
    <div class="pd-cols" aria-hidden="true"><span></span><span>${t("sets")} × ${t("repsShort")}</span></div>
    <ol class="pd-list">${items}</ol>
  </section>`;
}

const dayTitle = (d) => d.title || (isAr() ? d.title_ar : d.title_en) || "";

// The week at a glance: training days are numbered in the order you do them.
function weekStrip(days) {
  const L = I18N[state.lang];
  const todayWd = pyWeekday(localISO());
  const index = new Map(days.map((d, i) => [d.weekday, { d, n: i + 1 }]));
  const cells = L.dayOrder.map((w) => {
    const hit = index.get(w);
    const today = w === todayWd ? " today" : "";
    if (!hit) return `<li class="wk rest${today}"><span class="wk-day">${L.daysShort[w]}</span><span class="wk-dot" aria-hidden="true"></span><span class="wk-what">${t("rest")}</span></li>`;
    return `<li class="wk train${today}"><a href="#day-${hit.d.id}" data-action="jump-day" data-id="${hit.d.id}" aria-label="${esc(L.days[w] + ": " + dayTitle(hit.d))}">
      <span class="wk-day">${L.daysShort[w]}</span><span class="wk-n">${num(hit.n)}</span><span class="wk-what">${esc(dayTitle(hit.d))}</span></a></li>`;
  }).join("");
  return `<div class="card week-card"><div class="week-head"><h2>${t("yourWeek")}</h2>
      <span class="sub">${cnt(days.length, "trainingDays")}</span></div>
    <ol class="week">${cells}</ol></div>`;
}

function dayEditor(d, usedDays, n) {
  const L = I18N[state.lang];
  const template = isAr() ? d.title_ar : d.title_en;
  const weekdayOptions = L.dayOrder.map((w) =>
    `<option value="${w}" ${w === d.weekday ? "selected" : ""} ${w !== d.weekday && usedDays.has(w) ? "disabled" : ""}>${L.days[w]}</option>`).join("");
  const rows = d.exercises.map((e, i) => `
    <div class="ex-row">
      <div class="ex-order">
        <button class="mv" data-action="move-ex" data-id="${e.id}" data-dir="up" ${i === 0 ? "disabled" : ""} aria-label="up">▲</button>
        <button class="mv" data-action="move-ex" data-id="${e.id}" data-dir="down" ${i === d.exercises.length - 1 ? "disabled" : ""} aria-label="down">▼</button>
      </div>
      <button class="ex-title linkish" data-action="guide" data-key="${e.exercise_key}">${esc(nm(e))}<span class="info">i</span></button>
      <div class="ex-nums">
        <input class="input mini" type="number" min="1" max="15" inputmode="numeric" data-edit="sets" data-id="${e.id}" value="${e.sets}" aria-label="${t("sets")}">
        <span class="x">×</span>
        <input class="input mini reps" dir="ltr" maxlength="20" data-edit="reps" data-id="${e.id}" value="${esc(e.reps)}" aria-label="${t("repsShort")}">
      </div>
      <button class="icon-btn" data-action="del-ex" data-id="${e.id}" aria-label="delete">✕</button>
    </div>`).join("");
  return `<section class="card plan-day editing" id="day-${d.id}">
    <div class="pd-head"><span class="pd-num" aria-hidden="true">${num(n)}</span>
      <div class="pd-titles"><div class="pd-weekday">${tf("workoutN", { n: num(n) })}</div></div>
      <button class="btn small" data-action="done-day">${t("doneEditing")}</button></div>
    <div class="day-edit">
      <select class="input day-weekday" data-edit="weekday" data-day="${d.id}">${weekdayOptions}</select>
      <input class="input" data-edit="title" data-day="${d.id}" value="${esc(d.title ?? "")}" placeholder="${esc(d.title ? t("dayName") : template)}" maxlength="40">
      <button class="icon-btn" data-action="del-day" data-id="${d.id}" title="${t("deleteDay")}">🗑</button>
    </div>
    ${d.exercises.length ? `<div class="ex-cols"><span></span><span></span><span>${t("sets")} × ${t("repsShort")}</span><span></span></div>${rows}` : `<p class="empty">${t("emptyDay")}</p>`}
    <div class="add-row"><select class="input" id="add-${d.id}">${exerciseOptions()}</select>
      <button class="btn small" data-action="add-ex" data-day="${d.id}">+ ${t("add")}</button></div>
  </section>`;
}

async function viewPlan() {
  if (!exercisesCache) exercisesCache = await api("/api/exercises");
  const plan = await api("/api/workouts/plan").catch((e) => (e.status === 404 ? null : Promise.reject(e)));
  if (!plan || state.planMode === "choose") return startChooser(!!plan);

  const L = I18N[state.lang];
  const order = (d) => L.dayOrder.indexOf(d.weekday);
  const days = [...plan.days].sort((a, b) => order(a) - order(b));
  const used = new Set(days.map((d) => d.weekday));
  const free = L.dayOrder.filter((w) => !used.has(w));

  // progress
  const logs = await api("/api/workouts/logs?limit=100");
  const logged = new Set(logs.flatMap((l) => l.sets.map((s) => s.exercise_key)));
  const progKey = state.progressKey && logged.has(state.progressKey) ? state.progressKey : [...logged][0];
  let progressHtml = `<p class="empty">${t("noProgress")}</p>`;
  if (progKey) {
    const pts = await api(`/api/workouts/progress/${progKey}`);
    const progOptions = exercisesCache.filter((e) => logged.has(e.key))
      .map((e) => `<option value="${e.key}" ${e.key === progKey ? "selected" : ""}>${esc(isAr() ? e.ar : e.en)}</option>`).join("");
    progressHtml = `<select class="input" id="progress-select">${progOptions}</select>
      ${pts.length ? `<div class="sub" style="margin:10px 0 4px">${t("e1rm")} (${t("kg")})</div>${lineChart(pts)}` : ""}`;
  }

  return `<div class="page-head"><div><h1>${t("plan")}</h1><p class="sub">${esc(nm(plan, "split"))}</p></div>
      <button class="btn small ghost" data-action="start-over">${t("startOver")}</button></div>
    ${weekStrip(days)}
    ${days.map((d, i) => dayCard(d, used, i + 1)).join("")}
    <div class="card"><h2>+ ${t("addDay")}</h2>
      ${free.length ? `<div class="day-edit">
        <select class="input day-weekday" id="new-day-weekday">${free.map((w) => `<option value="${w}">${L.days[w]}</option>`).join("")}</select>
        <input class="input" id="new-day-title" placeholder="${t("dayName")}" maxlength="40">
        <button class="btn small" data-action="add-day">${t("add")}</button></div>` : `<p class="empty">${t("allDaysUsed")}</p>`}
    </div>
    <div class="card"><details><summary>${t("customExercise")}</summary>
      <form id="custom-ex-form">
        <div class="grid2">
          <div class="field"><label>${t("nameAr")}</label><input class="input" name="name_ar" required maxlength="60"></div>
          <div class="field"><label>${t("nameEn")}</label><input class="input" name="name_en" required maxlength="60" dir="ltr"></div>
        </div>
        <div class="field"><label>${t("muscle")}</label><select class="input" name="muscle">${MUSCLES.map((m) => `<option value="${m}">${t("m_" + m)}</option>`).join("")}</select></div>
        <button class="btn block ghost" type="submit">${t("createExercise")}</button>
      </form></details></div>
    <div class="card"><h2>${t("progress")}</h2>${progressHtml}</div>`;
}

// Inline edits in the plan editor save on change, without re-rendering (so focus isn't lost).
document.addEventListener("change", async (ev) => {
  const el = ev.target.closest("[data-edit]");
  if (!el) return;
  const field = el.dataset.edit;
  try {
    if (field === "sets" || field === "reps") {
      const value = field === "sets" ? Number(el.value) : el.value.trim();
      if (!value) { render(); return; }
      await api(`/api/workouts/plan/exercises/${el.dataset.id}`, { method: "PATCH", body: { [field]: value } });
      toast(t("saved"));
    } else if (field === "title") {
      await api(`/api/workouts/plan/days/${el.dataset.day}`, { method: "PATCH", body: { title: el.value } });
      toast(t("saved"));
    } else if (field === "weekday") {
      await api(`/api/workouts/plan/days/${el.dataset.day}`, { method: "PATCH", body: { weekday: Number(el.value) } });
      toast(t("saved")); render();
    }
  } catch (e) { toast(e.message); render(); }
});

// ---------------------------------------------------------------- exercise guide
// A simple, original front/back body diagram. Muscles are coloured by role.
function bodyMap(primary, secondary, fillFor = null) {
  const fill = (m) => fillFor ? fillFor(m) : primary.includes(m) ? "var(--protein)" : secondary.includes(m) ? "color-mix(in srgb, var(--protein) 40%, var(--surface-3))" : "var(--surface-3)";
  const r = (m, x, y, w, h, rx = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill(m)}"/>`;
  const e = (m, cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill(m)}"/>`;
  const base = (c) => `<circle cx="${c}" cy="16" r="10" fill="var(--surface-3)"/><rect x="${c - 4}" y="25" width="8" height="8" fill="var(--surface-3)"/>`;
  const both = (fn) => fn(-1) + fn(1);
  const front = (c) => base(c)
    + both((s) => e("shoulders", c + s * 25, 40, 8, 7))
    + both((s) => r("chest", c + (s < 0 ? -20 : 1), 34, 19, 20, 6))
    + r("abs", c - 11, 56, 22, 36, 6)
    + both((s) => r("biceps", c + (s < 0 ? -36 : 27), 48, 9, 28))
    + both((s) => r("forearms", c + (s < 0 ? -38 : 29), 79, 9, 28))
    + both((s) => r("quads", c + (s < 0 ? -19 : 2), 96, 17, 52, 7))
    + both((s) => r("calves", c + (s < 0 ? -17 : 4), 152, 13, 42, 6));
  const back = (c) => base(c)
    + `<polygon points="${c - 17},33 ${c + 17},33 ${c},50" fill="${fill("traps")}"/>`
    + both((s) => e("rear_delts", c + s * 25, 40, 8, 7))
    + both((s) => `<polygon points="${c + s * 4},52 ${c + s * 20},44 ${c + s * 16},78 ${c + s * 6},84" fill="${fill("lats")}"/>`)
    + r("lower_back", c - 9, 78, 18, 16, 5)
    + both((s) => r("triceps", c + (s < 0 ? -36 : 27), 48, 9, 28))
    + both((s) => r("forearms", c + (s < 0 ? -38 : 29), 79, 9, 28))
    + both((s) => e("glutes", c + s * 9, 104, 10, 10))
    + both((s) => r("hamstrings", c + (s < 0 ? -19 : 2), 114, 17, 36, 7))
    + both((s) => r("calves", c + (s < 0 ? -17 : 4), 152, 13, 42, 6));
  return `<svg class="bodymap" viewBox="0 0 240 214" direction="ltr" role="img" aria-label="muscles">
    ${front(60)}${back(180)}
    <text x="60" y="210" text-anchor="middle">${t("front")}</text><text x="180" y="210" text-anchor="middle">${t("back")}</text>
  </svg>`;
}

function openSheet(html) {
  closeSheet();
  const el = document.createElement("div");
  el.id = "sheet";
  el.className = "sheet-wrap";
  el.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">
    <button class="sheet-close" data-action="close-sheet" aria-label="${t("close")}">✕</button>${html}</div>`;
  el.addEventListener("click", (ev) => { if (ev.target === el) closeSheet(); });
  document.body.appendChild(el);
  document.body.style.overflow = "hidden";
}

function closeSheet() {
  document.getElementById("sheet")?.remove();
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") closeSheet(); });

async function showGuide(key) {
  const g = await api(`/api/exercises/${encodeURIComponent(key)}/guide`);
  const steps = isAr() ? g.steps_ar : g.steps_en;
  const tip = isAr() ? g.tip_ar : g.tip_en;
  const names = (list) => list.map((m) => t("mu_" + m)).join(sep());
  openSheet(`
    <h2 style="margin-bottom:4px">${esc(isAr() ? g.ar : g.en)}</h2>
    <div class="legend">
      ${g.primary.length ? `<span><i style="background:var(--protein)"></i>${t("primaryMuscles")}: ${names(g.primary)}</span>` : ""}
      ${g.secondary.length ? `<span><i style="background:color-mix(in srgb, var(--protein) 40%, var(--surface-3))"></i>${t("secondaryMuscles")}: ${names(g.secondary)}</span>` : ""}
    </div>
    ${bodyMap(g.primary, g.secondary)}
    ${steps.length ? `<h3 style="margin:14px 0 8px">${t("howTo")}</h3><ol class="steps">${steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>` : `<p class="sub">${t("noGuide")}</p>`}
    ${tip ? `<div class="tipbox"><b>${t("tipTitle")}:</b> ${esc(tip)}</div>` : ""}
    <a class="btn block ghost" href="${esc(g.video_url)}" target="_blank" rel="noopener noreferrer" style="margin-top:14px;text-decoration:none">${t("watchVideo")}</a>`);
}

// ---------------------------------------------------------------- food
const MEALS = ["breakfast", "lunch", "dinner", "snack"];

function debounce(fn, ms) { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), ms); }; }

// Picking a food only redraws the small form under the search box, not the whole page.
function showSelectedFood() {
  document.querySelectorAll("#food-results .result").forEach((r) =>
    r.classList.toggle("sel", Number(r.dataset.id) === state.selectedFood?.id));
  document.getElementById("selected-food").innerHTML = selectedFoodForm();
  bindSelectedFood();
  document.getElementById("add-food-form")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function bindSelectedFood() {
  const addForm = document.getElementById("add-food-form");
  if (!addForm) return;
  addForm.querySelector("input[name=grams]").addEventListener("input", updateFoodLive);
  updateFoodLive();
  addForm.onsubmit = async (ev) => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(addForm));
    const btn = addForm.querySelector("button[type=submit]");
    btn.disabled = true;
    try {
      await api("/api/meals", { method: "POST", body: { day: state.foodDay, meal_type: f.meal_type, food_id: state.selectedFood.id, grams: Number(f.grams) } });
      toast(t("added")); state.selectedFood = null; render();
    } catch (e) { toast(e.message); btn.disabled = false; }
  };
}

async function refreshResults() {
  const box = document.getElementById("food-results");
  if (!box) return;
  const cat = state.foodCat || "";
  const foods = await api(`/api/foods?q=${encodeURIComponent(state.foodQuery)}&category=${cat}`);
  if ((state.foodCat || "") !== cat) return; // a newer category was picked while this loaded
  state._foods = foods;
  const note = document.getElementById("food-cat-note");
  if (note) note.hidden = !APPROX_CATS.includes(cat);
  box.innerHTML = foods.map((f) => {
    const k = f.serving_g / 100;
    return `<div class="result ${state.selectedFood?.id === f.id ? "sel" : ""}" data-action="pick-food" data-id="${f.id}">
      <span>${esc(nm(f))}</span><span class="m">${num(Math.round(f.calories * k))} ${t("kcal")}${isAr() ? "،" : ","} <span class="p">${num(Math.round(f.protein * k))}${t("g")} ${t("proteinShort")}</span> / ${esc(nm(f, "serving"))}</span></div>`;
  }).join("") || `<div class="empty">${state.foodQuery ? t("noFoodMatch") : "—"}</div>`;
}

function selectedFoodForm() {
  const f = state.selectedFood;
  if (!f) return "";
  const hour = new Date().getHours();
  const guess = hour < 11 ? "breakfast" : hour < 16 ? "lunch" : hour < 21 ? "dinner" : "snack";
  const servings = [0.5, 1, 1.5, 2];
  return `<form id="add-food-form" class="picked">
    <div class="picked-title">${esc(nm(f))}</div>
    <div class="sub">${num(Math.round(f.calories * f.serving_g / 100))} ${t("kcal")} / ${esc(nm(f, "serving"))} (${num(f.serving_g)}${t("g")})</div>
    <div class="chips" style="margin-bottom:10px">
      ${servings.map((x) => `<button type="button" class="serv ${x === 1 ? "on" : ""}" data-serv="${x}">${num(x)} ${esc(nm(f, "serving"))}</button>`).join("")}
    </div>
    <div class="field"><label>${t("grams")}</label>
      ${stepper("grams", f.serving_g, 10, t("g"), false)}
      <div class="live" id="food-live"></div>
    </div>
    <div class="field"><label>${t("meal")}</label><div class="chips">
      ${MEALS.map((m) => `<label class="chip"><input type="radio" name="meal_type" value="${m}" ${m === guess ? "checked" : ""}><span>${t(m)}</span></label>`).join("")}
    </div></div>
    <button class="btn block" type="submit">+ ${t("add")}</button></form>`;
}

function updateFoodLive() {
  const f = state.selectedFood, input = document.querySelector("#add-food-form input[name=grams]");
  const out = document.getElementById("food-live");
  if (!f || !input || !out) return;
  const g = Number(input.value) || 0, k = g / 100;
  out.innerHTML = meta(`<b>${num(Math.round(f.calories * k))} ${t("kcal")}</b>`, `${t("protein")} ${num(Math.round(f.protein * k * 10) / 10)} ${t("g")}`,
    `${t("carbs")} ${num(Math.round(f.carbs * k * 10) / 10)} ${t("g")}`, `${t("fat")} ${num(Math.round(f.fat * k * 10) / 10)} ${t("g")}`);
  document.querySelectorAll("[data-serv]").forEach((b) => b.classList.toggle("on", Math.abs(Number(b.dataset.serv) * f.serving_g - g) < 0.01));
}

function guessMeal() {
  const hour = new Date().getHours();
  return hour < 11 ? "breakfast" : hour < 16 ? "lunch" : hour < 21 ? "dinner" : "snack";
}

const mealChips = (name, current) => `<div class="chips">${MEALS.map((m) => `<label class="chip"><input type="radio" name="${name}" value="${m}" ${m === current ? "checked" : ""}><span>${t(m)}</span></label>`).join("")}</div>`;

function waterCard(w, day) {
  const glasses = Math.round(w.goal_ml / 250);
  const filled = Math.min(Math.floor(w.ml / 250), glasses);
  const done = w.ml >= w.goal_ml;
  return `<div class="card water" id="water-card" data-day="${day}">
    <div class="card-head"><h2>${t("water")}</h2><span class="pill ${done ? "ok" : ""}"><bdi>${num(w.ml)} / ${num(w.goal_ml)}</bdi> ${t("ml")}</span></div>
    <div class="glasses">${Array.from({ length: glasses }, (_, i) => `<i class="${i < filled ? "on" : ""}"></i>`).join("")}</div>
    ${done ? `<p class="sub" style="margin:0 0 10px;color:var(--water-ink)">${t("waterGoalDone")}</p>` : ""}
    <div class="water-btns">
      <button class="btn ghost small" data-action="water" data-ml="-250" aria-label="−250">−</button>
      <button class="btn small" data-action="water" data-ml="250">+ ${t("glass")} <bdi>250</bdi></button>
      <button class="btn small" data-action="water" data-ml="500">+ ${t("bottle")} <bdi>500</bdi></button>
    </div></div>`;
}

function foodTabs() {
  return `<div class="segmented">${["search", "saved", "quick"].map((k) =>
    `<button class="${state.foodTab === k ? "on" : ""}" data-action="food-tab" data-tab-id="${k}">${t("tab" + k[0].toUpperCase() + k.slice(1))}</button>`).join("")}</div>`;
}

function savedTab(saved, recipes) {
  return `<div class="field"><label>${t("addTo")}</label>${mealChips("saved_meal_type", guessMeal())}</div>
    <h3 class="sec-title">${t("savedMeals")}</h3>
    ${saved.length ? saved.map((m) => `<div class="saved-row">
        <div class="saved-info"><b>${esc(m.name)}</b>
          ${meta(`${num(Math.round(m.totals.calories))} ${t("kcal")}`, `<span class="p">${t("protein")} ${num(Math.round(m.totals.protein))} ${t("g")}</span>`, cnt(m.items.length, "items"))}
          <span class="m">${m.items.map((i) => esc(isAr() ? i.food_ar : i.food_en)).join(sep())}</span></div>
        <button class="btn small" data-action="log-saved" data-id="${m.id}">+ ${t("add")}</button>
        <button class="icon-btn" data-action="del-saved" data-id="${m.id}" aria-label="delete">✕</button>
      </div>`).join("") : `<p class="empty">${t("noSavedMeals")}</p>`}
    <div class="sec-head"><h3 class="sec-title">${t("recipes")}</h3><button class="btn small ghost" data-action="new-recipe">${t("newRecipe")}</button></div>
    ${recipes.length ? recipes.map((r) => `<div class="saved-row">
        <div class="saved-info"><b>${esc(nm(r.food))}</b>
          ${meta(`${num(Math.round(r.per_serving.calories))} ${t("kcal")} ${t("perServing")}`, `<span class="p">${t("protein")} ${num(Math.round(r.per_serving.protein))} ${t("g")}</span>`, cnt(r.servings, "servings"))}</div>
        <button class="btn small" data-action="log-recipe" data-food="${r.food.id}" data-g="${r.food.serving_g}">${t("addServing")}</button>
        <button class="icon-btn" data-action="del-recipe" data-id="${r.id}" aria-label="delete">✕</button>
      </div>`).join("") : `<p class="empty">${t("noRecipes")}</p>`}`;
}

function quickTab() {
  return `<form id="quick-form">
    <p class="sub">${t("quickHint")}</p>
    <div class="field"><input class="input" name="name" maxlength="60" placeholder="${t("quickName")}"></div>
    <div class="grid2">
      <div class="field"><label>${t("calories")} *</label><input class="input" name="calories" type="number" min="1" max="5000" inputmode="numeric" required></div>
      <div class="field"><label>${t("protein")} (${t("g")})</label><input class="input" name="protein" type="number" min="0" step="0.1" inputmode="decimal"></div>
      <div class="field"><label>${t("carbs")} (${t("g")})</label><input class="input" name="carbs" type="number" min="0" step="0.1" inputmode="decimal"></div>
      <div class="field"><label>${t("fat")} (${t("g")})</label><input class="input" name="fat" type="number" min="0" step="0.1" inputmode="decimal"></div>
    </div>
    <div class="field"><label>${t("meal")}</label>${mealChips("meal_type", guessMeal())}</div>
    <button class="btn block" type="submit">+ ${t("add")}</button></form>`;
}

const FOOD_CATS = ["", "protein", "dairy", "grains", "legumes", "veg", "fruit", "nuts", "fats",
  "dishes", "fastfood", "snacks", "drinks", "supplements", "mine"];
const APPROX_CATS = ["dishes", "fastfood"];

function searchTab(recent) {
  return `${recent.length ? `<label>${t("recentFoods")}</label><div class="recent">${recent.map((f) => `<button data-action="pick-recent" data-id="${f.id}">${esc(nm(f))}</button>`).join("")}</div>` : ""}
      <input class="input" id="food-q" placeholder="${t("searchFood")}" value="${esc(state.foodQuery)}" autocomplete="off">
      <div class="cat-chips" role="tablist">${FOOD_CATS.map((c) => `<button type="button" role="tab" aria-selected="${(state.foodCat || "") === c}" class="${(state.foodCat || "") === c ? "on" : ""}" data-action="food-cat" data-cat="${c}">${t("cat_" + (c || "all"))}</button>`).join("")}</div>
      <p class="sub cat-note" id="food-cat-note" ${APPROX_CATS.includes(state.foodCat || "") ? "" : "hidden"}>${t("approxNote")}</p>
      <div class="results" id="food-results"></div>
      <div id="selected-food">${selectedFoodForm()}</div>`;
}

const yesterdayOf = (iso) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() - 1); return localISO(d); };

async function viewFood() {
  const tab = state.foodTab;
  const [n, w, recent, saved, recipes] = await Promise.all([
    api(`/api/meals?day=${state.foodDay}`),
    api(`/api/water?day=${state.foodDay}`),
    tab === "search" ? api("/api/foods/recent") : [],
    tab === "saved" ? api("/api/saved-meals") : [],
    tab === "saved" ? api("/api/recipes") : [],
  ]);
  state._nutrition = n;
  state._recent = recent;
  state._dayEntries = n.entries;
  const byMeal = Object.fromEntries(MEALS.map((m) => [m, n.entries.filter((e) => e.meal_type === m)]));
  const body = tab === "search" ? searchTab(recent) : tab === "saved" ? savedTab(saved, recipes) : quickTab();
  return `<div class="page-head"><h1>${t("food")}</h1>
      <input type="date" class="input" id="food-day" value="${state.foodDay}" style="width:auto;min-height:42px"></div>
    ${nutritionCard(n)}
    ${fitCard(n)}
    ${mealPlanCard()}
    <div class="card"><h2>${t("addFood")}</h2>${foodTabs()}${body}</div>
    <div class="card">
      <div class="card-head"><h2>${t("yourMeals")}</h2><button class="btn small ghost" data-action="copy-day">${t("copyYesterday")}</button></div>
      ${MEALS.map((m) => {
        const kcal = byMeal[m].reduce((s, e) => s + e.macros.calories, 0);
        return `<div class="meal"><div class="meal-head"><h3>${t(m)}</h3>
            <div class="meal-actions"><span class="kcal">${num(Math.round(kcal))} ${t("kcal")}</span>
              ${byMeal[m].length ? `<button class="icon-btn small-ic" data-action="save-meal" data-meal="${m}" title="${t("saveAsMeal")}" aria-label="${t("saveAsMeal")}">${ICONS.bookmark}</button>`
                : `<button class="icon-btn small-ic" data-action="copy-meal" data-meal="${m}" title="${t("copyMealYesterday")}" aria-label="${t("copyMealYesterday")}">${ICONS.copy}</button>`}
            </div></div>
          ${byMeal[m].map((e) => `<div class="entry"><div><div>${esc(isAr() ? e.food_ar : e.food_en)}</div>
            ${meta(`${num(e.grams)} ${t("g")}`, `${num(Math.round(e.macros.calories))} ${t("kcal")}`, `<span class="p">${t("protein")} ${num(Math.round(e.macros.protein))} ${t("g")}</span>`)}</div>
            <button class="icon-btn" data-action="del-meal" data-id="${e.id}">✕</button></div>`).join("") || `<div class="empty">${t("nothingYet")}</div>`}
        </div>`;
      }).join("")}
    </div>
    ${waterCard(w, state.foodDay)}
    <div class="card"><details><summary>${t("customFood")}</summary>
      <form id="custom-food-form">
        <div class="grid2">
          <div class="field"><label>${t("nameAr")}</label><input class="input" name="name_ar" required maxlength="100"></div>
          <div class="field"><label>${t("nameEn")}</label><input class="input" name="name_en" required maxlength="100" dir="ltr"></div>
        </div>
        <p class="sub">${t("per100")}</p>
        <div class="grid2">
          <div class="field"><label>${t("calories")}</label><input class="input" name="calories" type="number" step="0.1" min="0" required></div>
          <div class="field"><label>${t("protein")} (${t("g")})</label><input class="input" name="protein" type="number" step="0.1" min="0" required></div>
          <div class="field"><label>${t("carbs")} (${t("g")})</label><input class="input" name="carbs" type="number" step="0.1" min="0" required></div>
          <div class="field"><label>${t("fat")} (${t("g")})</label><input class="input" name="fat" type="number" step="0.1" min="0" required></div>
        </div>
        <input type="hidden" name="serving_g" value="100">
        <button class="btn block ghost" type="submit">${t("createFood")}</button>
      </form></details></div>`;
}



// ---------------------------------------------------------------- AI coach
const richText = (txt) => esc(txt).replace(/\n/g, "<br>");

function actionLine(a) {
  const name = esc(isAr() ? a.name_ar : a.name_en);
  const day = tf("onDay", { d: I18N[state.lang].days[a.weekday] });
  if (a.type === "add_exercise") return `<span class="act add">${t("actAdd")}</span>${name} <bdi dir="ltr">${num(a.sets)} × ${esc(a.reps)}</bdi> <span class="muted">${day}</span>`;
  if (a.type === "remove_exercise") return `<span class="act remove">${t("actRemove")}</span>${name} <span class="muted">${day}</span>`;
  return `<span class="act">${t("actUpdate")}</span>${name}: <bdi dir="ltr">${num(a.old_sets)} × ${esc(a.old_reps)} → ${num(a.sets)} × ${esc(a.reps)}</bdi> <span class="muted">${day}</span>`;
}

function bubble(m) {
  const changes = m.actions?.length ? `<div class="changes"><div class="sub-label">${t("coachChanges")}</div>
    <ul>${m.actions.map((a) => `<li>${actionLine(a)}</li>`).join("")}</ul>
    ${m.applied ? `<p class="applied">${ICONS.check}${t("coachApplied")}</p>`
      : `<button class="btn small" data-action="coach-apply" data-id="${m.id}">${t("coachApply")}</button>`}</div>` : "";
  return `<div class="bubble ${m.role}">${m.content ? `<div>${richText(m.content)}</div>` : ""}${changes}</div>`;
}

function weeklyText(text) {
  // Lines that are just a label ("What improved", "شو تحسّن") become small headings.
  return text.split("\n").filter((l) => l.trim()).map((l) => {
    const line = l.trim().replace(/^[*#\-\s]+|[*:]+$/g, "");
    return line.length < 28 && !/[.!؟?]$/.test(line) ? `<h3>${esc(line)}</h3>` : `<p>${esc(l.trim())}</p>`;
  }).join("");
}

async function viewCoach() {
  const c = await api(`/api/coach?today=${localISO()}&lang=${state.lang}`);
  state.coach = c;
  const busy = state.coachBusy;
  const weekly = c.weekly ? `<div class="weekly-text">${weeklyText(c.weekly.text)}</div>`
    : `<p class="sub">${t("coachWeeklyHint")}</p><button class="btn small" data-action="coach-weekly" ${busy ? "disabled" : ""}>${t("coachWeeklyMake")}</button>`;
  const starters = [1, 2, 3, 4].map((i) => `<button class="chip" data-action="coach-ask" data-q="${esc(t("coachStart" + i))}">${t("coachStart" + i)}</button>`).join("");
  const pending = state.coachPending ? `<div class="bubble user"><div>${richText(state.coachPending)}</div></div><div class="bubble assistant typing">${t("coachTyping")}</div>` : "";
  const out = c.remaining_today === 0;
  return `<h1>${t("coach")}</h1><p class="sub">${t("coachSub")}</p>
    <div class="card coach-weekly"><h2>${t("coachWeekly")}</h2>${weekly}</div>
    <div class="card">
      <div class="card-head"><h2>${t("coachChat")}</h2>${c.messages.length ? `<button class="link" data-action="coach-clear">${t("coachClear")}</button>` : ""}</div>
      <div class="chat" id="chat">
        ${!c.messages.length && !pending ? `<p class="sub" style="margin:0 0 8px">${t("coachEmpty")}</p><div class="chips starters">${starters}</div>` : ""}
        ${c.messages.map(bubble).join("")}${pending}
      </div>
      <form id="coach-form" class="coach-form">
        <textarea class="input" name="message" rows="2" maxlength="1000" placeholder="${t("coachPlaceholder")}" ${out || busy ? "disabled" : ""} required></textarea>
        <button class="btn" type="submit" ${out || busy ? "disabled" : ""}>${t("coachSend")}</button>
      </form>
      <p class="note">${out ? t("coachLimit") : tf("coachLeft", { n: cnt(c.remaining_today, "messages") })}</p>
      <p class="note">${t("coachDisclaimer")}</p>
    </div>`;
}

async function coachSend(text) {
  if (state.coachBusy || !text.trim()) return;
  state.coachBusy = true; state.coachPending = text.trim();
  await render(); scrollChat();
  try {
    await api("/api/coach/chat", { method: "POST", body: { message: text.trim(), today: localISO(), lang: state.lang } });
  } catch (e) {
    toast(e.status === 503 ? t("coachUnavailable") : e.status === 429 ? t("coachLimit") : e.message);
  }
  state.coachBusy = false; state.coachPending = null;
  await render(); scrollChat();
}

function scrollChat() {
  const chat = document.getElementById("chat");
  if (chat) chat.scrollTop = chat.scrollHeight;
}


// ---------------------------------------------------------------- reverse meal finder
function fitCard(n) {
  if (!n.targets) return "";
  const r = n.remaining;
  const left = (v) => num(Math.max(Math.round(v), 0));
  return `<div class="card fit-card">
    <h2>${t("fitTitle")}</h2><p class="card-sub">${t("fitDesc")}</p>
    <div class="fit-left">
      <span><b>${left(r.calories)}</b> ${t("kcal")}</span>
      <span class="p"><b>${left(r.protein)}</b> ${t("g")} ${t("protein")}</span>
      <span class="c"><b>${left(r.carbs)}</b> ${t("g")} ${t("carbs")}</span>
      <span class="f"><b>${left(r.fat)}</b> ${t("g")} ${t("fat")}</span>
    </div>
    ${r.calories < 60 ? `<p class="note">${t("fitDone")}</p>` : `<button class="btn small" data-action="fit-open">${t("fitOpen")}</button>`}
  </div>`;
}

function openFit() {
  const r = state._nutrition.remaining;
  const v = (x) => Math.max(Math.round(x), 0);
  const meal = guessMeal();
  openSheet(`<h2>${t("fitTitle")}</h2>
    <form id="fit-form">
      <div class="sub-label" style="margin-top:0">${t("fitLeft")}</div>
      <div class="grid2">
        <div class="field"><label>${t("calories")} (${t("kcal")})</label><input class="input" name="calories" type="number" min="0" max="10000" inputmode="numeric" value="${v(r.calories)}" required></div>
        <div class="field"><label>${t("protein")} (${t("g")})</label><input class="input" name="protein" type="number" min="0" max="1000" inputmode="numeric" value="${v(r.protein)}" required></div>
        <div class="field"><label>${t("carbs")} (${t("g")})</label><input class="input" name="carbs" type="number" min="0" max="2000" inputmode="numeric" value="${v(r.carbs)}"></div>
        <div class="field"><label>${t("fat")} (${t("g")})</label><input class="input" name="fat" type="number" min="0" max="1000" inputmode="numeric" value="${v(r.fat)}"></div>
      </div>
      <p class="note" style="margin-top:-4px">${t("fitLimitHint")}</p>
      <div class="field"><label>${t("fitFor")}</label>${chipGroup("meal_type", MEALS, meal)}</div>
      <button class="btn block" type="submit">${t("fitFind")}</button>
    </form>
    <div id="fit-results"></div>`);
  const form = document.getElementById("fit-form");
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const body = { calories: Number(f.calories), protein: Number(f.protein), meal_type: f.meal_type };
    if (f.carbs !== "") body.carbs = Number(f.carbs);
    if (f.fat !== "") body.fat = Number(f.fat);
    const box = document.getElementById("fit-results");
    if (body.calories < 60) { box.innerHTML = `<p class="empty">${t("fitDone")}</p>`; return; }
    const options = await api("/api/meal-plan/fit", { method: "POST", body });
    state._fit = { options, meal: f.meal_type };
    box.innerHTML = options.length ? `<div class="sub-label">${t("fitOptions")}</div>${options.map((o, i) => `
      <div class="fit-option">
        <div class="fit-items">${o.items.map((it) => `<div><b>${esc(nm(it.food))}</b> <span class="muted">${portionText(it.food, it.grams)}</span></div>`).join("")}
          <div class="note">${meta(`${num(o.calories)} ${t("kcal")}`, `<span class="p">${num(Math.round(o.protein))} ${t("g")} ${t("protein")}</span>`,
            `${num(Math.round(o.carbs))} ${t("g")} ${t("carbs")}`, `${num(Math.round(o.fat))} ${t("g")} ${t("fat")}`)}</div></div>
        <button class="btn small" data-action="fit-add" data-i="${i}">${t("fitAdd")}</button>
      </div>`).join("")}` : `<p class="empty">${t("fitNone")}</p>`;
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

// ---------------------------------------------------------------- meal planner
function saveMealPlan() {
  try { state.mealPlan ? localStorage.setItem("mealPlan", JSON.stringify(state.mealPlan)) : localStorage.removeItem("mealPlan"); } catch { /* ignore */ }
}

function portionText(food, grams) {
  const units = grams / food.serving_g;
  const whole = food.serving_g && food.serving_g !== 100 && Math.abs(units - Math.round(units * 2) / 2) < 0.01;
  return `${num(grams)} ${t("g")}${whole ? ` <span class="muted">(${num(units)} × ${esc(isAr() ? food.serving_ar : food.serving_en)})</span>` : ""}`;
}

function mealPlanCard() {
  const mp = state.mealPlan;
  const actions = (main) => `<div class="mp-actions">${main}
    <button class="btn small ghost" data-action="mp-prefs">${t("mpPrefs")}</button></div>`;
  if (!mp || mp.day !== state.foodDay) {
    return `<div class="card mp-card"><h2>${t("mpTitle")}</h2><p class="sub">${t("mpDesc")}</p>
      ${actions(`<button class="btn small" data-action="mp-make">${t("mpMake")}</button>`)}</div>`;
  }
  const meals = mp.meals.map((m, mi) => `
    <div class="mp-meal">
      <div class="mp-meal-head"><h3>${t(m.meal_type)}</h3>
        ${meta(`${num(m.calories)} ${t("kcal")}`, `<span class="p">${t("protein")} ${num(m.protein)} ${t("g")}</span>`)}</div>
      ${m.items.map((it, ii) => `<div class="mp-item">
        <div class="mp-item-main"><div>${esc(nm(it.food))}</div>
          <div class="note">${meta(portionText(it.food, it.grams), `${num(it.calories)} ${t("kcal")}`, `<span class="p">${num(Math.round(it.protein))} ${t("g")}</span>`)}</div></div>
        <button class="btn small ghost" data-action="mp-swap" data-meal="${mi}" data-item="${ii}">${t("mpSwap")}</button>
      </div>`).join("")}
    </div>`).join("");
  return `<div class="card mp-card">
    <div class="card-head"><h2>${t("mpTitle")}</h2><button class="link" data-action="mp-clear">${t("mpClear")}</button></div>
    <div class="mp-total">
      <div><div class="sub-label">${t("mpDayTotal")}</div><div class="mid-stat">${num(mp.calories)} <small>/ ${num(mp.target_calories)} ${t("kcal")}</small></div></div>
      <div><div class="sub-label">${t("protein")}</div><div class="mid-stat p">${num(mp.protein)} <small>/ ${num(mp.target_protein)} ${t("g")}</small></div></div>
    </div>
    ${meals}
    ${actions(`<button class="btn small" data-action="mp-log">${t("mpLogAll")}</button>
      <button class="btn small ghost" data-action="mp-make">${t("mpAnother")}</button>`)}
  </div>`;
}

function recountMealPlan() {
  const mp = state.mealPlan;
  for (const m of mp.meals) {
    m.calories = Math.round(m.items.reduce((sum, i) => sum + i.calories, 0));
    m.protein = Math.round(m.items.reduce((sum, i) => sum + i.protein, 0));
  }
  mp.calories = mp.meals.reduce((sum, m) => sum + m.calories, 0);
  mp.protein = mp.meals.reduce((sum, m) => sum + m.protein, 0);
}

async function makeMealPlan() {
  try {
    const plan = await api("/api/meal-plan", { method: "POST", body: { seed: Math.floor(Math.random() * 1_000_000) } });
    state.mealPlan = { ...plan, day: state.foodDay };
    saveMealPlan(); render();
  } catch (e) { toast(e.status === 400 ? t("mpNeedProfile") : e.message); }
}

async function openMealSwaps(mi, ii) {
  const m = state.mealPlan.meals[mi], it = m.items[ii];
  const swaps = await api("/api/meal-plan/alternatives", { method: "POST", body: { food_id: it.food.id, grams: it.grams, meal_type: m.meal_type } });
  state._swaps = { mi, ii, swaps };
  openSheet(`<h2 style="margin-bottom:4px">${tf("mpSwapTitle", { name: esc(nm(it.food)) })}</h2>
    <p class="sub">${it.role === "protein" ? t("mpSwapProtein") : t("mpSwapKcal")}: ${meta(`${num(it.calories)} ${t("kcal")}`, `<span class="p">${num(Math.round(it.protein))} ${t("g")}</span>`)}</p>
    ${swaps.length ? swaps.map((s, i) => `<button class="mp-swap-row" data-action="mp-pick" data-i="${i}">
        <span>${esc(nm(s.food))}<span class="note">${meta(portionText(s.food, s.grams), `${num(s.calories)} ${t("kcal")}`, `<span class="p">${num(Math.round(s.protein))} ${t("g")}</span>`)}</span></span>
        <span class="mp-pick">${t("mpSwap")}</span></button>`).join("") : `<p class="empty">${t("mpNoSwaps")}</p>`}`);
}

async function openMealPrefs() {
  const [prefs, foods] = await Promise.all([api("/api/meal-plan/prefs"), api("/api/meal-plan/foods")]);
  const liked = new Set(prefs.liked), disliked = new Set(prefs.disliked);
  const chip = (f) => {
    const st = liked.has(f.food.id) ? "like" : disliked.has(f.food.id) ? "avoid" : "";
    return `<button type="button" class="pref-chip ${st}" data-action="mp-pref-chip" data-id="${f.food.id}" aria-pressed="${st ? "true" : "false"}">
      ${esc(nm(f.food))}<span class="pref-state">${st === "like" ? t("mpLike") : st === "avoid" ? t("mpAvoid") : ""}</span></button>`;
  };
  openSheet(`<h2>${t("mpPrefs")}</h2>
    <form id="mp-prefs-form">
      <label>${t("mpBudget")}</label>
      <div class="segmented">${[1, 2, 3].map((b) => `<label class="seg-radio"><input type="radio" name="budget" value="${b}" ${prefs.budget === b ? "checked" : ""}><span>${t("budget" + b)}</span></label>`).join("")}</div>
      <p class="note">${t("mpBudgetNote")}</p>
      <label style="margin-top:16px">${t("mpFoodsLabel")}</label>
      <p class="note" style="margin:0 0 10px">${t("mpPrefsHint")}</p>
      ${["protein", "carb", "veg", "fat", "fruit"].map((r) => `<div class="sub-label">${t("mpRole_" + r)}</div>
        <div class="pref-chips">${foods.filter((f) => f.role === r).map(chip).join("")}</div>`).join("")}
      <button class="btn block" type="submit" style="margin-top:18px">${t("save")}</button>
    </form>`);
  document.getElementById("mp-prefs-form").onsubmit = async (ev) => {
    ev.preventDefault();
    const ids = (cls) => [...document.querySelectorAll(`.pref-chip.${cls}`)].map((b) => Number(b.dataset.id));
    const budget = Number(new FormData(ev.target).get("budget"));
    try {
      await api("/api/meal-plan/prefs", { method: "PUT", body: { budget, liked: ids("like"), disliked: ids("avoid") } });
      closeSheet(); toast(t("saved"));
    } catch (e) { toast(e.message); }
  };
}

// ---------------------------------------------------------------- recipe builder
const recipeDraft = { ingredients: [] };

function recipeTotals() {
  const tot = { calories: 0, protein: 0, carbs: 0, fat: 0, grams: 0 };
  for (const { food, grams } of recipeDraft.ingredients) {
    for (const k of ["calories", "protein", "carbs", "fat"]) tot[k] += (food[k] * grams) / 100;
    tot.grams += grams;
  }
  return tot;
}

function drawRecipeList() {
  const list = document.getElementById("rb-list");
  if (!list) return;
  list.innerHTML = recipeDraft.ingredients.map(({ food, grams }, i) => `<div class="ing-row">
      <div class="pi-main"><div class="pi-name">${esc(nm(food))}</div><div class="pi-kcal">${num(Math.round((food.calories * grams) / 100))} ${t("kcal")}</div></div>
      ${stepper(`rg-${i}`, grams, 10, t("g"), false)}
      <button type="button" class="icon-btn" data-action="rb-remove" data-i="${i}" aria-label="remove">✕</button></div>`).join("");
  drawRecipeTotal();
}

function drawRecipeTotal() {
  const servings = Math.max(1, Number(document.querySelector("#recipe-form [name=servings]")?.value) || 1);
  const tot = recipeTotals();
  document.getElementById("rb-total").innerHTML = recipeDraft.ingredients.length
    ? meta(`${t("recipeTotal")}: <b>${num(Math.round(tot.calories))} ${t("kcal")}</b>`, `${t("perServing")}: <b>${num(Math.round(tot.calories / servings))} ${t("kcal")}</b>`, `${t("protein")} ${num(Math.round(tot.protein / servings))} ${t("g")}`)
    : "";
}

function openRecipeBuilder() {
  recipeDraft.ingredients = [];
  openSheet(`<h2>${t("newRecipe").replace("+ ", "")}</h2>
    <form id="recipe-form">
      <div class="grid2">
        <div class="field"><label>${t("nameAr")}</label><input class="input" name="name_ar" required maxlength="100"></div>
        <div class="field"><label>${t("nameEn")}</label><input class="input" name="name_en" required maxlength="100" dir="ltr"></div>
      </div>
      <div class="grid2">
        <div class="field"><label>${t("servings")}</label>${stepper("servings", 4, 1, "", false)}</div>
        <div class="field"><label>${t("cookedWeight")}</label><input class="input" name="cooked" type="number" min="1" inputmode="numeric"></div>
      </div>
      <p class="note" style="margin-top:-6px">${t("cookedHint")}</p>
      <h3 class="sec-title">${t("ingredients")}</h3>
      <input class="input" id="rb-q" placeholder="${t("addIngredient")}" autocomplete="off">
      <div class="results" id="rb-results"></div>
      <div id="rb-list"></div>
      <p class="live" id="rb-total"></p>
      <button class="btn block" type="submit">${t("saveRecipe")}</button>
    </form>`);
  const form = document.getElementById("recipe-form");
  document.getElementById("rb-q").addEventListener("input", debounce(async (ev) => {
    const q = ev.target.value.trim();
    const box = document.getElementById("rb-results");
    if (!q) { box.innerHTML = ""; return; }
    const foods = (await api(`/api/foods?q=${encodeURIComponent(q)}`)).filter((f) => f.kind !== "recipe");
    state._rbFoods = foods;
    box.innerHTML = foods.slice(0, 8).map((f) => `<div class="result" data-action="rb-add" data-id="${f.id}"><span>${esc(nm(f))}</span><span class="m">+ ${num(f.serving_g)}${t("g")}</span></div>`).join("")
      || `<div class="empty">—</div>`;
  }, 250));
  // Grams and servings change live without redrawing the list (so the cursor stays put).
  form.addEventListener("input", (ev) => {
    const m = /^rg-(\d+)$/.exec(ev.target.name || "");
    if (m) {
      const ing = recipeDraft.ingredients[m[1]];
      ing.grams = Number(ev.target.value) || 0;
      ev.target.closest(".ing-row").querySelector(".pi-kcal").textContent = `${num(Math.round((ing.food.calories * ing.grams) / 100))} ${t("kcal")}`;
    }
    if (m || ev.target.name === "servings") drawRecipeTotal();
  });
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    const ingredients = recipeDraft.ingredients.filter((i) => i.grams > 0);
    if (!ingredients.length) return toast(t("addIngredient"));
    const fd = new FormData(form);
    try {
      await api("/api/recipes", { method: "POST", body: {
        name_ar: fd.get("name_ar"), name_en: fd.get("name_en"), servings: Math.max(1, Number(fd.get("servings")) || 1),
        cooked_weight_g: Number(fd.get("cooked")) || null,
        ingredients: ingredients.map((i) => ({ food_id: i.food.id, grams: i.grams })),
      } });
      closeSheet(); toast(t("saved")); render();
    } catch (e) { toast(e.message); }
  };
}

function openSaveMeal(mealType) {
  const entries = (state._dayEntries || []).filter((e) => e.meal_type === mealType);
  openSheet(`<h2>${t("saveAsMeal")}</h2>
    <p class="sub">${entries.map((e) => esc(isAr() ? e.food_ar : e.food_en)).join(sep())}</p>
    <form id="save-meal-form"><div class="field"><label>${t("mealName")}</label>
      <input class="input" name="name" required maxlength="60" value="${esc(t(mealType))}"></div>
      <button class="btn block" type="submit">${t("save")}</button></form>`);
  document.getElementById("save-meal-form").onsubmit = async (ev) => {
    ev.preventDefault();
    const name = new FormData(ev.target).get("name");
    try {
      await api("/api/saved-meals", { method: "POST", body: { name, items: entries.map((e) => ({ food_id: e.food_id, grams: e.grams })) } });
      closeSheet(); toast(t("saved"));
    } catch (e) { toast(e.message); }
  };
}

async function copyFromYesterday(mealType = null) {
  const res = await api("/api/meals/copy", { method: "POST", body: { from_day: yesterdayOf(state.foodDay), to_day: state.foodDay, meal_type: mealType } });
  toast(res.length ? tf("copiedN", { n: cnt(res.length, "items") }) : t("nothingToCopy"));
  if (res.length) render();
}

// ---------------------------------------------------------------- notifications
// New followers and likes. The count is checked on start, every minute while the app is open,
// and whenever the user comes back to the tab; opening the list marks everything as seen.
function updateNotifBadges() {
  const n = state.notifUnread || 0;
  const badge = document.getElementById("notif-badge");
  if (badge) { badge.hidden = !n; badge.textContent = num(Math.min(n, 99)); }
  const dot = document.getElementById("nav-dot");
  if (dot) dot.hidden = !n;
  const bell = document.querySelector('[data-action="notifications"]');
  if (bell) bell.setAttribute("aria-label", n ? tf("notificationsNew", { n: num(n) }) : t("notifications"));
}

async function loadNotifications() {
  if (!state.token || !navigator.onLine) return null;
  try {
    const res = await api("/api/notifications");
    state.notifUnread = res.unread;
    updateNotifBadges();
    return res;
  } catch { return null; }  // a missed check is retried in a minute
}

setInterval(() => { if (document.visibilityState === "visible") loadNotifications(); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") loadNotifications(); });

const localDayOf = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

function notificationRow(n) {
  const name = `<b>${esc(n.user.name)}</b>`;
  const text = n.type === "follow"
    ? tf(n.user.is_following ? "notifFollowedBack" : "notifFollowed", { name })
    : tf("notifLiked", { name, day: relDay(n.workout_day) });
  const action = n.type === "follow" && !n.user.is_following ? followBtn(n.user).replace("+ " + t("follow"), t("followBack")) : "";
  return `<li class="notif ${n.unread ? "unread" : ""}">${avatar(n.user)}
    <div class="notif-text"><span>${text}</span><span class="time">${relDay(localDayOf(n.at))}</span></div>${action}</li>`;
}

async function openNotifications() {
  const res = await loadNotifications();
  if (!res) return toast(t(navigator.onLine ? "serverError" : "offline"));
  openSheet(`<h2>${t("notifications")}</h2>
    ${res.items.length ? `<ul class="notif-list">${res.items.map(notificationRow).join("")}</ul>`
      : `<p class="empty">${t("noNotifications")}</p>`}`);
  if (res.unread) {
    try { await api("/api/notifications/seen", { method: "POST" }); state.notifUnread = 0; updateNotifBadges(); } catch { /* shows again next time */ }
  }
}

// ---------------------------------------------------------------- social
const avatar = (u, size = "") => `<button class="avatar ${size}" data-action="open-user" data-u="${esc(u.username)}" aria-label="${esc(u.name)}">${esc((u.name || "?").trim().charAt(0).toUpperCase())}</button>`;

function relDay(iso) {
  const days = Math.round((new Date(localISO() + "T12:00:00") - new Date(iso + "T12:00:00")) / 86400000);
  if (days <= 0) return t("todayRel");
  if (days === 1) return t("yesterdayRel");
  if (days < 7) return cnt(days, "daysAgo");
  return new Date(iso + "T12:00:00").toLocaleDateString(isAr() ? "ar-SA-u-ca-gregory-nu-latn" : "en-US", { day: "numeric", month: "short" });
}

function followBtn(u) {
  return `<button class="btn small ${u.is_following ? "ghost" : ""}" data-action="${u.is_following ? "unfollow" : "follow"}" data-u="${esc(u.username)}">${u.is_following ? "✓ " + t("following") : "+ " + t("follow")}</button>`;
}

function postCard(p) {
  const title = isAr() ? p.title_ar : p.title_en;
  return `<div class="card post">
    <div class="post-head">${avatar(p.user)}
      <div class="post-who"><button class="linkish" data-action="open-user" data-u="${esc(p.user.username)}"><b>${esc(p.user.name)}</b>${p.is_mine ? ` <span class="pill" style="padding:1px 8px">${t("you")}</span>` : ""}</button>
        ${meta(`<bdi dir="ltr">@${esc(p.user.username)}</bdi>`, relDay(p.day))}</div></div>
    ${title ? `<div class="post-title">${esc(title)}</div>` : ""}
    <div class="post-stats">
      <div><b>${num(p.sets_count)}</b><span>${t("setsLabel")}</span></div>
      <div><b>${num(Math.round(p.volume_kg))}</b><span>${t("volumeLabel")}</span></div>
      <div><b>${num(p.exercises.length)}</b><span>${t("exercisesLabel")}</span></div>
    </div>
    <ul class="post-ex">${p.exercises.slice(0, 5).map((e) => `<li><span>${esc(isAr() ? e.name_ar : e.name_en)}</span>
      <span class="m">${cnt(e.sets, "sets")}${sep()}${t("best")} <bdi dir="ltr">${e.best_weight_kg}×${e.best_reps}</bdi></span></li>`).join("")}
      ${p.exercises.length > 5 ? `<li class="m">+${num(p.exercises.length - 5)}</li>` : ""}</ul>
    <button class="like ${p.liked_by_me ? "on" : ""}" data-action="like" data-id="${p.id}" data-n="${p.likes}" ${p.is_mine ? "disabled" : ""}>💪 <span>${num(p.likes)}</span></button>
  </div>`;
}

function userRow(u) {
  return `<div class="user-row">${avatar(u)}
    <button class="linkish user-info" data-action="open-user" data-u="${esc(u.username)}"><b>${esc(u.name)}</b>${meta(`<bdi dir="ltr">@${esc(u.username)}</bdi>`, u.follows_you ? t("followsYou") : "")}</button>
    ${followBtn(u)}</div>`;
}



// ---------------------------------------------------------------- smart gym swap
function saveSwaps() {
  // keep only today's swaps
  const day = localISO();
  state.swaps = Object.fromEntries(Object.entries(state.swaps).filter(([k]) => k.startsWith(day + ":")));
  try { localStorage.setItem("swaps", JSON.stringify(state.swaps)); } catch { /* ignore */ }
}

function applySwaps(w, day) {
  for (const e of w.day?.exercises || []) {
    const s = state.swaps[`${day}:${e.id}`];
    if (!s) continue;
    e.swapped_from = { name_ar: e.name_ar, name_en: e.name_en };
    Object.assign(e, { exercise_key: s.exercise_key, name_ar: s.name_ar, name_en: s.name_en, muscle: s.muscle,
      suggested_weight_kg: s.suggested_weight_kg, per_hand: s.per_hand, last_sets: [] });
  }
}

async function openGymSwaps(id) {
  const e = state._today.day.exercises.find((x) => x.id === id);
  const current = Number(document.querySelector(`[name="w-${e.exercise_key}-1"]`)?.value) || e.suggested_weight_kg || "";
  const exclude = state._today.day.exercises.map((x) => x.exercise_key).join(",");
  const swaps = await api(`/api/exercises/${e.exercise_key}/swaps?reps=${encodeURIComponent(e.reps)}&exclude=${exclude}${current ? `&weight=${current}` : ""}`);
  state._swapFor = { id, swaps };
  openSheet(`<h2 style="margin-bottom:4px">${tf("swapTitle", { name: esc(nm(e)) })}</h2><p class="sub">${t("swapSub")}</p>
    ${swaps.length ? swaps.map((s, i) => `<div class="swap-row">
      <div class="swap-main"><div class="swap-name">${esc(nm(s))}</div>
        <div class="swap-tags"><span class="eq">${t("eq_" + s.equipment)}</span><span class="${s.same_angle ? "angle" : "angle near"}">${t(s.same_angle ? "sameAngle" : "nearAngle")}</span></div>
        ${s.suggested_weight_kg ? `<div class="note">${tf("startWith", { w: num(s.suggested_weight_kg), kg: t("kg") })}${s.per_hand ? ` ${t("perHand")}` : ""}${s.from_history ? `${isAr() ? "،" : ","} ${t("fromLast")}` : ""}</div>` : ""}</div>
      <button class="btn small" data-action="swap-pick" data-i="${i}">${t("swapDo")}</button></div>`).join("")
      : `<p class="empty">${t("noSwaps")}</p>`}`);
}

// ---------------------------------------------------------------- streaks
const flame = (days, cls = "") => `<span class="flame ${days ? "" : "off"} ${cls}">${ICONS.flame}<b>${num(days)}</b></span>`;

function nudgeBanner(st) {
  if (!st?.nudges?.length) return "";
  return `<div class="nudge-banner">${ICONS.flame}<span>${tf("nudgedYou", { names: st.nudges.map((n) => esc(n.name)).join(sep()) })}</span>
    <button class="btn small ghost" data-action="nudges-seen">${t("dismiss")}</button></div>`;
}

const dayName = (iso) => I18N[state.lang].days[pyWeekday(iso)];

function myStreakLine(me) {
  if (!me.days) return t("streakStart");
  if (me.trained_today) return `${ICONS.check}${tf("streakSafe", { d: dayName(me.deadline) })}`;
  if (me.at_risk) return `${ICONS.hourglass}${t("streakLastChance")}`;
  return tf("streakRestDay", { d: dayName(me.deadline) });
}

function friendStatus(f, me) {
  const name = esc(f.name.split(" ")[0]);
  if (!f.days) return t("friendBroken");
  if (f.friend_trained_today && me.trained_today) return t("bothTrained");
  if (f.friend_at_risk) return `<span class="risk">${ICONS.hourglass}${tf("friendRisk", { name })}</span>`;
  return f.friend_trained_today ? tf("friendTrained", { name }) : tf("friendNotYet", { name });
}

// The last 14 days: a flame on days you trained, so the "2 rest days" rule is visible.
function streakCalendar(recent) {
  return `<div class="scal" role="img" aria-label="${t("last14")}">${recent.map((d) => {
    const today = d.day === localISO();
    return `<span class="scal-day ${d.trained ? "on" : ""} ${today ? "today" : ""}">
      <i>${d.trained ? ICONS.flame : ""}</i><small>${num(Number(d.day.slice(8)))}</small></span>`;
  }).join("")}</div>`;
}

function streaksCard(st) {
  const me = st.me;
  const friends = st.friends.map((f) => `<li class="frow">
      ${avatar(f)}
      <div class="frow-main"><div class="frow-name">${esc(f.name)}</div><div class="note">${friendStatus(f, me)}</div></div>
      ${flame(f.days)}
      ${!f.friend_trained_today ? (f.nudged_today ? `<span class="nudged">${t("nudged")}</span>`
        : `<button class="btn small ghost" data-action="nudge" data-u="${esc(f.username)}" data-name="${esc(f.name)}">${t("nudge")}</button>`) : ""}
    </li>`).join("");
  return `<div class="card streak-card">
    <div class="card-head"><h2>${t("streaksTitle")}</h2><button class="link" data-action="streak-help">${t("streakHow")}</button></div>
    <div class="my-streak ${me.at_risk ? "risk" : ""}">
      ${flame(me.days, "big")}
      <div><div class="streak-label">${t("streakDaysLabel")}</div>
        ${me.best > me.days ? `<div class="note">${tf("streakBest", { n: cnt(me.best, "days") })}</div>` : ""}</div>
    </div>
    <p class="streak-status ${me.at_risk ? "risk" : ""}">${myStreakLine(me)}</p>
    <div class="sub-label">${t("last14")}</div>
    ${streakCalendar(me.recent)}
    <div class="sub-label" style="margin-top:20px">${t("friendStreaks")}</div>
    ${friends ? `<ul class="frows">${friends}</ul>` : `<p class="empty">${t("friendsNone")}</p>`}
  </div>`;
}

function streakHelp() {
  openSheet(`<h2>${t("streakHow")}</h2>
    <ol class="steps">${[1, 2, 3, 4].map((i) => `<li>${t("help" + i)}</li>`).join("")}</ol>
    <button class="btn block" data-action="close-sheet">${t("dismiss")}</button>`);
}

async function viewSocial() {
  const [feed, st] = await Promise.all([api("/api/feed"), api(`/api/streaks?today=${localISO()}`)]);
  return `<div class="page-head"><div><h1>${t("social")}</h1><p class="sub"><bdi dir="ltr">@${esc(state.user.username)}</bdi></p></div>
      <button class="btn small ghost" data-action="share-handle">${t("shareHandle")}</button></div>
    ${nudgeBanner(st)}${streaksCard(st)}
    <div class="card">
      <input class="input" id="user-q" placeholder="${t("findFriends")}" autocomplete="off" dir="auto">
      <div id="user-results"></div>
    </div>
    <h2 style="margin:20px 4px 12px">${t("feedTitle")}</h2>
    ${feed.length ? feed.map(postCard).join("") : `<div class="card empty-feed"><p>${t("feedEmpty")}</p>
      <button class="btn small" data-action="share-handle">${t("shareHandle")}</button></div>`}`;
}

async function searchUsers(q) {
  const box = document.getElementById("user-results");
  if (!box) return;
  if (q.trim().length < 2) { box.innerHTML = ""; return; }
  const users = await api(`/api/users/search?q=${encodeURIComponent(q.trim())}`);
  box.innerHTML = users.length ? users.map(userRow).join("") : `<p class="empty" style="padding-top:10px">${t("noResults")}</p>`;
}

async function openUser(username) {
  const p = await api(`/api/users/${encodeURIComponent(username)}`);
  const u = p.user;
  openSheet(`<div class="profile-head">${avatar(u, "lg")}
      <div><h2 style="margin:0">${esc(u.name)}</h2><div class="sub" style="margin:0">${meta(`<bdi dir="ltr">@${esc(u.username)}</bdi>`, u.follows_you ? t("followsYou") : "")}</div></div></div>
    <div class="post-stats" style="margin:16px 0">
      <div><b>${p.workouts_count == null ? "—" : num(p.workouts_count)}</b><span>${t("workoutsCount")}</span></div>
      <div><b>${num(u.followers)}</b><span>${t("followers")}</span></div>
      <div><b>${num(u.following)}</b><span>${t("followingCount")}</span></div>
    </div>
    ${p.is_me ? "" : `<div id="sheet-follow">${followBtn(u).replace("btn small", "btn block")}</div>`}
    ${p.is_private && !p.is_me ? `<p class="tipbox">${t("privateProfile")}</p>` : ""}
    <div class="sheet-posts">${p.workouts.length ? p.workouts.map(postCard).join("") : (p.is_private && !p.is_me ? "" : `<p class="empty" style="margin-top:12px">${t("noWorkoutsYet")}</p>`)}</div>`);
}

async function shareHandle() {
  const text = tf("shareText", { u: state.user.username });
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
    await navigator.clipboard.writeText(text); toast(t("copied"));
  } catch { /* user cancelled */ }
}

document.addEventListener("input", debounce((ev) => { if (ev.target.id === "user-q") searchUsers(ev.target.value); }, 300));

// ---------------------------------------------------------------- profile
function targetsCards(p) {
  const T = p.targets, goal = p.goal;
  const diff = Math.abs(T.calorie_change), kg = Math.abs(T.weekly_change_kg);
  const explain = tf(`explain_${goal}`, { tdee: num(T.tdee), diff: num(diff), kg: num(kg) });

  // protein range bar: position of the recommended value between min and max
  const span = T.protein_max_g - T.protein_min_g || 1;
  const recPct = ((T.protein_g - T.protein_min_g) / span) * 100;

  return `
  <div class="card hero">
    <div class="hero-label">${t(`eatFor_${goal}`)}${T.tdee_source === "measured" ? ` <span class="pill ok">${t("measuredBadge")}</span>` : ""}</div>
    <div class="hero-num">${num(T.calories)} <span>${t("kcalPerDay")}</span></div>
    <p class="hero-text">${explain}</p>
    ${T.floor_applied ? `<p class="hero-warn">${t("floorNote")}</p>` : ""}
    <label style="margin-top:16px">${t("compareGoals")}</label>
    <div class="goal-tiles">
      ${["cut", "maintain", "bulk"].map((g) => `
        <button class="goal-tile ${g === goal ? "on" : ""}" data-action="set-goal" data-goal="${g}">
          <span class="g-name">${t(g)}</span><span class="g-kcal">${num(T.goal_calories[g])}</span><span class="g-unit">${t("kcal")}</span>
        </button>`).join("")}
    </div>
  </div>

  <div class="card">
    <h2>${t("proteinTitle")}</h2>
    <div class="range">
      <div class="range-track"><i style="inset-inline-start:${recPct}%"></i></div>
      <div class="range-labels">
        <div><span class="rl">${t("proteinMin")}</span><b>${num(T.protein_min_g)} ${t("g")}</b></div>
        <div class="best"><span class="rl">${t("proteinBest")}</span><b>${num(T.protein_g)} ${t("g")}</b></div>
        <div><span class="rl">${t("proteinMax")}</span><b>${num(T.protein_max_g)} ${t("g")}</b></div>
      </div>
    </div>
    <p class="explain">${tf("proteinExplain", { min: num(T.protein_min_g), rec: num(T.protein_g), max: num(T.protein_max_g) })}</p>
    <p class="explain">${tf("perMeal", { n: num(Math.round(T.protein_g / 4)) })}</p>
    <p class="note" style="margin-top:6px">${t("proteinExample")}</p>
  </div>

  <div class="card">
    <h2>${t("carbsFat")}</h2>
    <div class="stats two">
      <div class="stat"><div class="v" style="color:var(--carbs-ink)">${num(T.carbs_g)} ${t("g")}</div><div class="l">${t("carbs")}<br>${t("carbsRest")}</div></div>
      <div class="stat"><div class="v" style="color:var(--fat-ink)">${num(T.fat_g)} ${t("g")}</div><div class="l">${t("fat")}<br>${tf("fatRange", { min: num(T.fat_min_g), max: num(T.fat_max_g) })}</div></div>
    </div>
    <details style="margin-top:14px"><summary>${t("howCalc")}</summary>
      <div class="calc">
        <div>${tf("calcLine1", { bmr: num(T.bmr) })}</div>
        <div>${tf("calcLine2", { f: num(T.activity_factor), tdee: num(T.tdee) })}</div>
        <div>${tf(`calcLine3_${goal}`, { cal: num(T.goal_calories[goal]) })}</div>
      </div>
      <p class="note">${t("targetsNote")}</p>
    </details>
  </div>`;
}

function progressRow(label, have, need) {
  const pct = Math.min(100, (have / need) * 100);
  return `<div class="ad-row"><div class="bar-label"><span>${label}</span><span><bdi>${num(Math.min(have, need))} / ${num(need)}</bdi></span></div>
    <div class="bar"><i style="width:${pct}%;background:var(--ink)"></i></div></div>`;
}

function adaptiveCard(ad, weights) {
  const todayW = weights.find((w) => w.day === localISO());
  const head = `<h2>${t("adaptiveTitle")}</h2><p class="sub">${t("adaptiveIntro")}</p>
    <div class="weight-row"><label for="weight-input">${t("todayWeight")}</label>
      <div class="row"><input class="input" id="weight-input" type="number" min="30" max="300" step="0.1" inputmode="decimal" value="${todayW ? todayW.weight_kg : ""}">
      <button class="btn" data-action="log-weight" style="flex:0 0 auto">${todayW ? "✓ " : ""}${t("logWeight")}</button></div></div>`;
  if (ad.status !== "ready") {
    return `<div class="card">${head}
      ${progressRow(t("weighIns"), ad.weigh_ins, ad.weigh_ins_needed)}
      ${progressRow(t("loggedDays"), ad.logged_days, ad.logged_days_needed)}
      ${progressRow(t("periodDays"), ad.span_days, ad.span_days_needed)}
      <p class="note">${t("adaptiveCollecting")}</p></div>`;
  }
  const weekly = `${ad.weekly_change_kg > 0 ? "+" : ""}${num(ad.weekly_change_kg)}`;
  return `<div class="card">${head}
    <p class="explain">${tf("adaptiveReady", { est: num(ad.estimated_tdee), formula: num(ad.formula_tdee), avg: num(ad.avg_intake), weekly: `<bdi dir="ltr">${weekly}</bdi>` })}</p>
    ${ad.applied
      ? `<p class="pill ok" style="display:inline-block;margin:6px 0 12px">${t("appliedLabel")}</p><br><button class="btn ghost small" data-action="reset-adaptive">${t("backToFormula")}</button>`
      : `<button class="btn block" data-action="apply-adaptive">${tf("applyCalories", { cal: num(ad.suggested_calories) })}</button>`}
  </div>`;
}

function chipGroup(name, options, current) {
  return `<div class="chips">${options.map((o) => `<label class="chip"><input type="radio" name="${name}" value="${o}" ${current === o ? "checked" : ""}><span>${t(o)}</span></label>`).join("")}</div>`;
}


// ---------------------------------------------------------------- progress dashboard
function bars(values, { max, target, labels, cls = "" }) {
  const top = Math.max(max ?? 0, ...values, target ?? 0) || 1;
  return `<div class="bars ${cls}"><div class="bars-plot" style="--n:${values.length}">
    ${target ? `<i class="bars-target" style="bottom:${(target / top) * 100}%"></i>` : ""}
    ${values.map((v, i) => `<div class="bar-col"><span class="bar-v" style="height:${Math.max((v / top) * 100, v ? 3 : 0)}%"></span>
      <span class="bar-l">${labels[i]}</span></div>`).join("")}</div></div>`;
}

function weightChart(weeks) {
  // Bars start near the lightest week so small changes are visible; the scale is labelled.
  const vals = weeks.map((w) => w.avg_kg);
  const lo = Math.floor(Math.min(...vals) - 1), hi = Math.ceil(Math.max(...vals) + 0.5);
  return `<div class="bars weight"><div class="bars-plot" style="--n:${weeks.length}">
    ${weeks.map((w, i) => `<div class="bar-col"><span class="bar-num">${num(w.avg_kg)}</span>
      <span class="bar-v" style="height:${((w.avg_kg - lo) / (hi - lo)) * 80}%"></span>
      <span class="bar-l">${weeks.length <= 5 || i === 0 || i === weeks.length - 1 || i === Math.floor((weeks.length - 1) / 2) ? shortDate(w.week_start) : ""}</span></div>`).join("")}</div></div>
    <p class="note">${t("weeklyAvgNote")}</p>`;
}

const shortDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString(isAr() ? "ar-SA-u-ca-gregory-nu-latn" : "en-US", { day: "numeric", month: "short" });
const weekdayShort = (iso) => I18N[state.lang].daysShort[pyWeekday(iso)];
const signed = (n, unit = "") => `<bdi dir="ltr">${n > 0 ? "+" : n < 0 ? "−" : ""}${num(Math.abs(n))}${unit === "%" ? "%" : ""}</bdi>${unit && unit !== "%" ? unit : ""}`;


// Weekly sets per muscle, drawn on the body map: the more ideal the volume, the stronger the green.
const MUSCLE_FILL = {
  none: "var(--surface-3)",
  low: "color-mix(in srgb, var(--accent) 30%, var(--surface-3))",
  close: "color-mix(in srgb, var(--accent) 62%, var(--surface-3))",
  good: "var(--accent)",
  high: "color-mix(in srgb, var(--accent) 60%, var(--text))",
};
// The muscles a balanced program should hit every week (small helpers are left out of the hint).
const MAIN_MUSCLES = ["chest", "lats", "shoulders", "quads", "hamstrings", "glutes", "biceps", "triceps"];

function muscleCard(m) {
  const map = m.map, byRegion = Object.fromEntries(map.regions.map((r) => [r.region, r]));
  const weekNav = `<div class="week-nav">
    <button class="icon-btn" data-action="muscle-week" data-d="1" aria-label="${t("prevWeek")}">‹</button>
    <span>${state.muscleWeeksAgo === 0 ? t("thisWeek") : tf("musclesWeekOf", { d: shortDate(map.week_start) })}</span>
    <button class="icon-btn" data-action="muscle-week" data-d="-1" aria-label="${t("nextWeek")}" ${state.muscleWeeksAgo === 0 ? "disabled" : ""}>›</button></div>`;
  if (!map.trained) {
    return `<div class="card"><h2>${t("musclesTitle")}</h2><p class="card-sub">${t("muscleSub")}</p>${weekNav}
      ${bodyMap([], [], () => MUSCLE_FILL.none)}<p class="empty">${t("musclesNone")}</p></div>`;
  }
  const focus = MAIN_MUSCLES.filter((r) => ["none", "low"].includes(byRegion[r].status)).map((r) => t("mu_" + r));
  const rows = [...map.regions].sort((a, b) => b.sets - a.sets).map((r) => `
    <li class="mrow ${r.status}">
      <span class="mrow-name"><i style="background:${MUSCLE_FILL[r.status]}"></i>${t("mu_" + r.region)}</span>
      <span class="mrow-track" aria-hidden="true"><span class="mrow-zone"></span><span class="mrow-fill" style="width:${Math.min(r.sets / 25, 1) * 100}%"></span></span>
      <span class="mrow-num"><b>${num(r.sets)}</b> <span class="mrow-st">${t("st_" + r.status)}</span></span>
    </li>`).join("");
  return `<div class="card">
    <h2>${t("musclesTitle")}</h2><p class="card-sub">${t("muscleSub")}</p>${weekNav}
    <p class="sub" style="margin:0 0 6px">${tf("musclesTrained", { n: num(map.trained), m: num(map.regions.length) })}</p>
    ${bodyMap([], [], (r) => MUSCLE_FILL[byRegion[r]?.status || "none"])}
    <div class="mlegend">${["none", "low", "close", "good", "high"].map((k) => `<span><i style="background:${MUSCLE_FILL[k]}"></i>${t("st_" + k)}</span>`).join("")}</div>
    ${focus.length ? `<p class="focus-hint">${tf("musclesFocus", { list: focus.join(sep()) })}</p>` : ""}
    <details class="more"><summary>${tf("showAllMuscles", { n: num(map.regions.length) })}</summary>
      <ul class="mrows">${rows}</ul>
      <p class="note">${t("idealSets")}</p>
    </details>
  </div>`;
}

function sparkline(series) {
  const W = 96, H = 30, vals = series.map((p) => p.index);
  const lo = Math.min(...vals, 100), hi = Math.max(...vals, 100), span = hi - lo || 1;
  const x = (i) => (series.length === 1 ? W / 2 : (i * W) / (series.length - 1));
  const y = (v) => H - 3 - ((v - lo) / span) * (H - 6);
  const d = series.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.index).toFixed(1)}`).join(" ");
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" direction="ltr" aria-hidden="true">
    <line x1="0" x2="${W}" y1="${y(100)}" y2="${y(100)}" class="spark-base"/>
    <path d="${d}"/><circle cx="${x(series.length - 1)}" cy="${y(vals.at(-1))}" r="3"/></svg>`;
}

function strengthCard(groups, lifts) {
  const body = !groups.length ? `<p class="empty">${t("strengthNone")}</p>` : `
    <ul class="glist">${groups.map((g) => `<li>
      <div><div class="lift-name">${t("m_" + g.group)}</div><div class="note">${cnt(g.exercises, "exercises")}</div></div>
      ${sparkline(g.series)}
      <span class="delta ${g.change_pct >= 0 ? "up" : "down"} big">${signed(g.change_pct, "%")}</span></li>`).join("")}</ul>
    <p class="note">${t("strengthNote")}</p>`;
  const byExercise = lifts.length ? `<details class="more"><summary>${t("byExercise")}</summary>
    <ul class="lift-list">${lifts.map((l) => `<li>
      <div><div class="lift-name">${esc(isAr() ? l.name_ar : l.name_en)}</div>
        <div class="note">${meta(cnt(l.sessions, "workouts"), shortDate(l.since))}</div></div>
      <div class="lift-nums"><bdi dir="ltr">${num(l.first_e1rm)} → <b>${num(l.latest_e1rm)}</b></bdi> ${t("kg")}
        <span class="delta ${l.change_pct >= 0 ? "up" : "down"}">${signed(l.change_pct, "%")}</span></div></li>`).join("")}</ul>
    <p class="note">${t("liftsNote")}</p></details>` : "";
  return `<div class="card"><h2>${t("strengthTitle")}</h2><p class="card-sub">${t("strengthSubTxt")}</p>${body}${byExercise}</div>`;
}

function progressView(p, muscles) {
  const a = p.adherence, w = p.weight, n = p.nutrition;

  const adherence = !a.planned_per_week ? `<p class="empty">${t("adherenceNoPlan")}</p>` : `
    <div class="stat-row">
      <div class="big-stat">${a.percent == null ? "—" : `${num(a.percent)}<small>%</small>`}</div>
      <div class="stat-side">
        <div>${tf("adherenceThisWeek", { done: num(a.this_week_done), planned: num(a.planned_per_week) })}</div>
        <div class="dots" aria-hidden="true">${Array.from({ length: Math.max(a.planned_per_week, a.this_week_done) }, (_, i) => `<i class="${i < a.this_week_done ? "on" : ""}"></i>`).join("")}</div>
      </div>
    </div>
    ${a.percent == null ? `<p class="note">${t("adherenceWait")}</p>` : ""}
    <div class="sub-label">${t("last4Weeks")}</div>
    ${bars(a.weeks.map((x) => x.done), { target: a.planned_per_week, labels: a.weeks.map((x) => shortDate(x.week_start)), cls: "accent" })}`;

  const weight = !w.weeks.length ? `<p class="empty">${t("weightNone")}</p>` : `
    <div class="stat-row">
      <div><div class="sub-label">${t("latestWeight")}</div><div class="big-stat">${num(w.latest_kg)}<small>${t("kg")}</small></div></div>
      ${w.change_kg != null ? `<div class="stat-side end"><div class="sub-label">${tf("changeOverWeeks", { n: cnt(w.weeks.length - 1, "weeks") })}</div>
        <div class="delta">${signed(w.change_kg, " " + t("kg"))}</div><div class="note">${signed(w.per_week_kg, " " + t("kg"))} ${t("perWeekShort")}</div></div>` : ""}
    </div>
    ${w.weeks.length > 1 ? weightChart(w.weeks) : ""}`;

  const nutrition = !n.logged_days ? `<p class="empty">${t("nutritionNone")}</p>` : `
    <div class="grid2 stat-pair">
      <div><div class="sub-label">${t("avgCalories")}</div><div class="mid-stat">${num(n.avg_calories)} <small>/ ${num(n.target_calories)}</small></div>
        <div class="note">${tf("daysOnTarget", { n: num(n.calorie_days_on_target), m: cnt(n.logged_days, "days") })}</div></div>
      <div><div class="sub-label">${t("avgProtein")}</div><div class="mid-stat p">${num(n.avg_protein)} <small>/ ${num(n.target_protein)} ${t("g")}</small></div>
        <div class="note">${tf("daysOnTarget", { n: num(n.protein_days_on_target), m: cnt(n.logged_days, "days") })}</div></div>
    </div>
    <div class="sub-label">${t("calories")}</div>
    ${bars(n.days.map((d) => d.calories), { target: n.target_calories, labels: n.days.map((d) => weekdayShort(d.day)) })}
    <div class="sub-label">${t("protein")}</div>
    ${bars(n.days.map((d) => d.protein), { target: n.protein_min, labels: n.days.map((d) => weekdayShort(d.day)), cls: "protein" })}
    <p class="note">${t("targetLine")}</p>`;

  return `${muscleCard(muscles)}${strengthCard(muscles.groups, p.lifts)}
    <div class="card"><h2>${t("adherenceTitle")}</h2><p class="card-sub">${t("adherenceSub")}</p>${adherence}</div>
    <div class="card"><h2>${t("nutritionTitle")}</h2><p class="card-sub">${t("nutritionSub")}</p>${nutrition}</div>
    <div class="card"><h2>${t("weightTitle")}</h2><p class="card-sub">${t("weightSub")}</p>${weight}</div>`;
}

async function viewProfile() {
  const p = await api("/api/profile").catch((e) => (e.status === 404 ? null : Promise.reject(e)));
  state._profile = p;
  const day = localISO();
  const tab = p ? state.profileTab : "settings";
  const [st, prog] = await Promise.all([
    api(`/api/streaks?today=${day}`).catch(() => null),
    p ? api(`/api/progress?today=${day}`) : null,
  ]);
  const data = { st, prog };
  if (tab === "progress") data.muscles = await api(`/api/progress/muscles?today=${day}&weeks_ago=${state.muscleWeeksAgo}`);
  if (tab === "targets") [data.ad, data.weights] = await Promise.all([api(`/api/adaptive?today=${day}`), api("/api/weights?days=2")]);
  return renderProfilePage(p, tab, data);
}

// Who you are and where you stand, at a glance.
function profileHero(p, { st, prog }) {
  const u = state.user;
  const tile = (value, label, cls = "", action = "") => `<${action ? `button data-tab="${action}"` : "div"} class="ptile ${cls}">
      <div class="ptile-v">${value}</div><div class="ptile-l">${label}</div></${action ? "button" : "div"}>`;
  const a = prog?.adherence;
  const weight = prog?.weight.latest_kg ?? p?.weight_kg;
  return `<div class="card phero">
    <div class="phero-id">${avatar(u, "lg")}
      <div><div class="phero-name">${esc(u.name)}</div><div class="sub"><bdi dir="ltr">@${esc(u.username)}</bdi></div></div>
    </div>
    <div class="ptiles">
      ${tile(flame(st?.me.days || 0), t("streakDaysLabel"), st?.me.at_risk ? "risk" : "", "social")}
      ${tile(a?.planned_per_week ? tf("nOfM", { n: num(a.this_week_done), m: `<small>${num(a.planned_per_week)}</small>` }) : "—", t("thisWeekWorkouts"))}
      ${tile(weight ? `${num(weight)}<small>${t("kg")}</small>` : "—", t("weightNow"))}
    </div>
  </div>`;
}

function profileForm(p) {
  const v = p || { sex: "male", age: "", height_cm: "", weight_kg: "", activity_level: "moderate", goal: "cut" };
  const activity = `<select class="input" name="activity_level">${["sedentary", "light", "moderate", "active", "very_active"].map((o) => `<option value="${o}" ${v.activity_level === o ? "selected" : ""}>${t(o)}</option>`).join("")}</select>`;
  return `<form class="card" id="profile-form">
      <h2>${t("yourInfo")}</h2>
      <div class="field"><label>${t("goal")}</label>${chipGroup("goal", ["cut", "maintain", "bulk"], v.goal)}</div>
      <div class="field"><label>${t("sex")}</label>${chipGroup("sex", ["male", "female"], v.sex)}</div>
      <div class="grid3">
        <div class="field"><label>${t("age")}</label><input class="input" name="age" type="number" min="14" max="100" inputmode="numeric" value="${v.age}" required></div>
        <div class="field"><label>${t("height")}</label><input class="input" name="height_cm" type="number" min="120" max="230" step="0.5" inputmode="decimal" value="${v.height_cm}" required></div>
        <div class="field"><label>${t("weight")}</label><input class="input" name="weight_kg" type="number" min="35" max="300" step="0.1" inputmode="decimal" value="${v.weight_kg}" required></div>
      </div>
      <div class="field"><label>${t("activity")}</label>${activity}</div>
      <button class="btn block" type="submit">${p ? t("save") : t("saveAndCalc")}</button>
    </form>`;
}

// Password, devices and account deletion. Changes ask for the password: a phone left unlocked is not enough.
function accountCard() {
  return `<div class="card">
    <h2>${t("accountTitle")}</h2>
    <form id="password-form" class="stack-form">
      <h3>${t("passwordTitle")}</h3>
      <div class="field"><label for="cur-pw">${t("currentPassword")}</label><input class="input" id="cur-pw" name="current_password" type="password" required autocomplete="current-password" dir="ltr"></div>
      <div class="field"><label for="new-pw">${t("newPassword")}</label><input class="input" id="new-pw" name="new_password" type="password" required minlength="8" maxlength="128" autocomplete="new-password" dir="ltr"></div>
      <div class="error" id="password-error"></div>
      <button class="btn ghost block" type="submit">${t("changePassword")}</button>
    </form>
    <div class="stack-form">
      <h3>${t("devicesTitle")}</h3>
      <p class="sub">${t("devicesHint")}</p>
      <button class="btn ghost block" type="button" data-action="logout-all">${t("logoutAll")}</button>
    </div>
    <form id="delete-form" class="stack-form danger-zone">
      <h3>${t("deleteTitle")}</h3>
      <p class="sub">${t("deleteHint")}</p>
      <div class="field"><label for="del-pw">${t("password")}</label><input class="input" id="del-pw" name="password" type="password" required autocomplete="current-password" dir="ltr"></div>
      <div class="error" id="delete-error"></div>
      <button class="btn danger block" type="submit" id="delete-btn">${t("deleteAccount")}</button>
    </form>
  </div>`;
}

function renderProfilePage(p, tab, data) {
  if (!p) {
    // no profile yet: the form first, but the account controls and sign-out stay reachable
    return `<h1>${t("profile")}</h1><p class="sub">${t("setupProfile")}</p>${profileForm(null)}${accountCard()}
      <button class="btn ghost block" data-action="logout">${t("logout")}</button>
      <p class="sub legal-line">${legalLinks("legalLine")}</p>`;
  }
  const tabs = `<div class="segmented page-seg three">${["progress", "targets", "settings"].map((k) =>
    `<button class="${tab === k ? "on" : ""}" data-action="profile-tab" data-tab-id="${k}">${t(k + "Tab")}</button>`).join("")}</div>`;
  const head = `<h1 class="sr-only">${t("profile")}</h1>${profileHero(p, data)}${tabs}`;
  if (tab === "progress") return head + progressView(data.prog, data.muscles);
  if (tab === "targets") return head + targetsCards(p) + adaptiveCard(data.ad, data.weights);
  return `${head}${profileForm(p)}
    <form class="card" id="social-form">
      <h2>${t("socialSettings")}</h2>
      <div class="field"><label>${t("usernameLabel")}</label>
        <div class="handle-input" dir="ltr"><span>@</span><input class="input" name="username" value="${esc(state.user.username)}" maxlength="20" autocomplete="off" pattern="[a-zA-Z0-9_.]{3,20}"></div></div>
      <label class="switch-row"><span><b>${t("privateLabel")}</b><br><span class="sub" style="font-size:13px">${t("privateHint")}</span></span>
        <input type="checkbox" name="is_private" ${state.user.is_private ? "checked" : ""}><i class="switch-ui"></i></label>
      <button class="btn block ghost" type="submit">${t("save")}</button>
    </form>
    ${accountCard()}
    <p class="sub" style="text-align:center;margin:4px 0 12px"><span dir="ltr">${esc(state.user.email)}</span></p>
    <button class="btn ghost block" data-action="logout">${t("logout")}</button>
    <p class="sub legal-line">${legalLinks("legalLine")}</p>`;
}

// ---------------------------------------------------------------- events
document.addEventListener("click", async (ev) => {
  const serv = ev.target.closest("[data-serv]");
  if (serv && state.selectedFood) {
    const input = document.querySelector("#add-food-form input[name=grams]");
    input.value = Math.round(Number(serv.dataset.serv) * state.selectedFood.serving_g);
    updateFoodLive();
    return;
  }
  const stepBtn = ev.target.closest("[data-step]");
  if (stepBtn) {
    const input = stepBtn.parentElement.querySelector("input");
    const step = Number(stepBtn.dataset.step);
    const next = Math.max(0, Math.round(((Number(input.value) || 0) + step) * 10) / 10);
    input.value = next;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }
  const el = ev.target.closest("[data-action],[data-tab]");
  if (!el) return;
  if (el.dataset.tab) { closeSheet(); state.tab = el.dataset.tab; window.scrollTo(0, 0); return render(); }
  const a = el.dataset.action;
  try {
    if (a === "lang") setLang(isAr() ? "en" : "ar");
    else if (a === "theme") toggleTheme();
    else if (a === "set-goal") {
      const { targets, ...current } = state._profile;
      await api("/api/profile", { method: "PUT", body: { ...current, goal: el.dataset.goal } });
      render();
    }
    else if (a === "toggle-set") {
      const row = el.closest(".set-row");
      row.classList.toggle("done");
      updateSetsCount();
      if (row.classList.contains("done")) startRest(); else stopRest();
    }
    else if (a === "rest-add") { timer.left += 30; drawRest(); }
    else if (a === "guide") await showGuide(el.dataset.key);
    else if (a === "open-user") await openUser(el.dataset.u);
    else if (a === "nudge") {
      try {
        await api(`/api/streaks/${encodeURIComponent(el.dataset.u)}/nudge`, { method: "POST", body: { today: localISO() } });
        toast(tf("nudgeSent", { name: el.dataset.name })); render();
      } catch (e) { toast(e.message); }
    } else if (a === "streak-help") streakHelp();
    else if (a === "busy") await openGymSwaps(Number(el.dataset.id));
    else if (a === "fit-open") openFit();
    else if (a === "fit-add") {
      const { options, meal } = state._fit;
      const o = options[Number(el.dataset.i)];
      try {
        await api("/api/meals/batch", { method: "POST", body: { day: state.foodDay, meal_type: meal, items: o.items.map((i) => ({ food_id: i.food.id, grams: i.grams })) } });
        closeSheet(); toast(t("fitAdded")); render();
      } catch (e) { toast(e.message); }
    }
    else if (a === "swap-pick") {
      const { id, swaps } = state._swapFor;
      state.swaps[`${localISO()}:${id}`] = swaps[Number(el.dataset.i)];
      saveSwaps(); closeSheet(); toast(t("swapDone")); render();
    } else if (a === "swap-undo") { delete state.swaps[`${localISO()}:${el.dataset.id}`]; saveSwaps(); render(); }
    else if (a === "nudges-seen") { await api("/api/streaks/nudges/seen", { method: "POST", body: { today: localISO() } }); render(); }
    else if (a === "coach-ask") coachSend(el.dataset.q);
    else if (a === "coach-apply") {
      try { await api(`/api/coach/messages/${el.dataset.id}/apply`, { method: "POST" }); toast(t("coachAppliedToast")); render(); }
      catch (e) { toast(e.message); }
    } else if (a === "coach-clear") { await api(`/api/coach/messages?today=${localISO()}`, { method: "DELETE" }); render(); }
    else if (a === "coach-weekly") {
      state.coachBusy = true; el.textContent = t("coachTyping"); el.disabled = true;
      try { await api("/api/coach/weekly", { method: "POST", body: { today: localISO(), lang: state.lang } }); }
      catch (e) { toast(e.status === 503 ? t("coachUnavailable") : e.message); }
      state.coachBusy = false; render();
    }
    else if (a === "mp-make") await makeMealPlan();
    else if (a === "mp-clear") { state.mealPlan = null; saveMealPlan(); render(); }
    else if (a === "mp-prefs") await openMealPrefs();
    else if (a === "mp-swap") await openMealSwaps(Number(el.dataset.meal), Number(el.dataset.item));
    else if (a === "mp-pick") {
      const { mi, ii, swaps } = state._swaps;
      state.mealPlan.meals[mi].items[ii] = swaps[Number(el.dataset.i)];
      recountMealPlan(); saveMealPlan(); closeSheet(); render();
    } else if (a === "mp-pref-chip") {
      const next = el.classList.contains("like") ? "avoid" : el.classList.contains("avoid") ? "" : "like";
      el.classList.remove("like", "avoid"); if (next) el.classList.add(next);
      el.setAttribute("aria-pressed", next ? "true" : "false");
      el.querySelector(".pref-state").textContent = next === "like" ? t("mpLike") : next === "avoid" ? t("mpAvoid") : "";
    } else if (a === "mp-log") {
      for (const m of state.mealPlan.meals) {
        if (!m.items.length) continue;
        await api("/api/meals/batch", { method: "POST", body: { day: state.foodDay, meal_type: m.meal_type, items: m.items.map((i) => ({ food_id: i.food.id, grams: i.grams })) } });
      }
      state.mealPlan = null; saveMealPlan(); toast(t("mpLogged")); render();
    }
    else if (a === "muscle-week") { state.muscleWeeksAgo = Math.max(0, state.muscleWeeksAgo + Number(el.dataset.d)); render(); }
    else if (a === "profile-tab") { state.profileTab = el.dataset.tabId; render(); }
    else if (a === "food-tab") { state.foodTab = el.dataset.tabId; state.selectedFood = null; render(); }
    else if (a === "food-cat") {
      state.foodCat = el.dataset.cat; state.selectedFood = null;
      document.querySelectorAll("[data-action=food-cat]").forEach((b) => {
        const on = b === el; b.classList.toggle("on", on); b.setAttribute("aria-selected", on);
      });
      document.getElementById("selected-food").innerHTML = "";
      refreshResults();
    }
    else if (a === "water") {
      const card = document.getElementById("water-card");
      const w = await api("/api/water", { method: "POST", body: { day: card.dataset.day, ml: Number(el.dataset.ml) } });
      card.outerHTML = waterCard(w, card.dataset.day);
    } else if (a === "log-saved") {
      const mealType = document.querySelector("input[name=saved_meal_type]:checked")?.value || guessMeal();
      await api(`/api/saved-meals/${el.dataset.id}/log`, { method: "POST", body: { day: state.foodDay, meal_type: mealType } });
      toast(t("added")); render();
    } else if (a === "log-recipe") {
      const mealType = document.querySelector("input[name=saved_meal_type]:checked")?.value || guessMeal();
      await api("/api/meals", { method: "POST", body: { day: state.foodDay, meal_type: mealType, food_id: Number(el.dataset.food), grams: Number(el.dataset.g) } });
      toast(t("added")); render();
    } else if (a === "del-saved" || a === "del-recipe") {
      if (!el.dataset.armed) { el.dataset.armed = "1"; el.textContent = t("sure"); el.classList.add("armed"); return; }
      await api(`/api/${a === "del-saved" ? "saved-meals" : "recipes"}/${el.dataset.id}`, { method: "DELETE" });
      toast(t("deleted")); render();
    } else if (a === "new-recipe") openRecipeBuilder();
    else if (a === "rb-add") {
      const food = state._rbFoods.find((f) => f.id === Number(el.dataset.id));
      recipeDraft.ingredients.push({ food, grams: food.serving_g });
      document.getElementById("rb-q").value = "";
      document.getElementById("rb-results").innerHTML = "";
      drawRecipeList();
    } else if (a === "rb-remove") { recipeDraft.ingredients.splice(Number(el.dataset.i), 1); drawRecipeList(); }
    else if (a === "save-meal") openSaveMeal(el.dataset.meal);
    else if (a === "copy-day") await copyFromYesterday();
    else if (a === "copy-meal") await copyFromYesterday(el.dataset.meal);
    else if (a === "log-weight") {
      const v = Number(document.getElementById("weight-input").value);
      if (!v) return;
      await api("/api/weights", { method: "PUT", body: { day: localISO(), weight_kg: v } });
      toast(t("saved")); render();
    } else if (a === "apply-adaptive") { await api(`/api/adaptive/apply?today=${localISO()}`, { method: "POST" }); toast(t("saved")); render(); }
    else if (a === "reset-adaptive") { await api("/api/adaptive/apply", { method: "DELETE" }); toast(t("saved")); render(); }
    else if (a === "share-handle") await shareHandle();
    else if (a === "follow" || a === "unfollow") {
      await api(`/api/users/${encodeURIComponent(el.dataset.u)}/follow`, { method: a === "follow" ? "POST" : "DELETE" });
      const nowFollowing = a === "follow";
      document.querySelectorAll(`[data-action="follow"][data-u="${el.dataset.u}"], [data-action="unfollow"][data-u="${el.dataset.u}"]`).forEach((b) => {
        b.dataset.action = nowFollowing ? "unfollow" : "follow";
        b.classList.toggle("ghost", nowFollowing);
        b.textContent = nowFollowing ? "✓ " + t("following") : "+ " + t("follow");
      });
      if (state.tab === "social" && !document.getElementById("sheet")) render();
    } else if (a === "like") {
      const liked = el.classList.contains("on");
      await api(`/api/workouts/logs/${el.dataset.id}/like`, { method: liked ? "DELETE" : "POST" });
      const n = Number(el.dataset.n) + (liked ? -1 : 1);
      el.dataset.n = n; el.classList.toggle("on", !liked); el.querySelector("span").textContent = num(n);
    }
    else if (a === "close-sheet") closeSheet();

    else if (a === "rest-stop") stopRest();
    else if (a === "toggle-pw") {
      const input = document.getElementById("auth-pw");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      el.setAttribute("aria-pressed", String(show));
      el.textContent = show ? t("hidePassword") : t("showPassword");
    }
    else if (a === "auth-switch") { state.authMode = state.authMode === "login" ? "register" : "login"; render(); }
    else if (a === "auth-recover") { state.authMode = "recover"; state.resetEmail = null; render(); }
    else if (a === "auth-login") { state.authMode = "login"; render(); }
    else if (a === "resend-code") {
      try { await requestResetCode(state.resetEmail); toast(t("codeResent")); } catch (e) { toast(e.message); }
    } else if (a === "change-email") { state.resetEmail = null; renderRecover(); }
    else if (a === "logout") logout();
    else if (a === "notifications") await openNotifications();
    else if (a === "logout-all") {
      try {
        const res = await api("/api/auth/logout-all", { method: "POST" });
        state.token = res.access_token; store.set("token", res.access_token);
        toast(t("loggedOutAll"));
      } catch (e) { toast(e.message); }
    }
    else if (a === "pick-day") {
      const d = Number(el.dataset.day);
      state.pickedDays = state.pickedDays.includes(d) ? state.pickedDays.filter((x) => x !== d) : [...state.pickedDays, d];
      render();
    } else if (a === "generate") {
      await api("/api/workouts/plan", { method: "POST", body: { weekdays: state.pickedDays } });
      state.planMode = null; toast(t("saved")); render();
    } else if (a === "start-custom") {
      await api("/api/workouts/plan/custom", { method: "POST", body: { days: [] } });
      state.planMode = null; render();
    } else if (a === "start-over") { state.planMode = "choose"; state.pickedDays = []; window.scrollTo(0, 0); render(); }
    else if (a === "cancel-edit") { state.planMode = null; render(); }
    else if (a === "edit-day") { state.editDay = Number(el.dataset.id); await render(); document.getElementById(`day-${el.dataset.id}`)?.scrollIntoView({ block: "start", behavior: "smooth" }); }
    else if (a === "done-day") { const id = state.editDay; state.editDay = null; await render(); document.getElementById(`day-${id}`)?.scrollIntoView({ block: "start" }); }
    else if (a === "jump-day") { ev.preventDefault(); document.getElementById(`day-${el.dataset.id}`)?.scrollIntoView({ block: "start", behavior: "smooth" }); }
    else if (a === "add-day") {
      const weekday = Number(document.getElementById("new-day-weekday").value);
      const title = document.getElementById("new-day-title").value;
      await api("/api/workouts/plan/days", { method: "POST", body: { weekday, title } });
      toast(t("added")); render();
    } else if (a === "del-day") {
      if (!el.dataset.armed) { el.dataset.armed = "1"; el.textContent = t("sure"); el.classList.add("armed"); return; }
      await api(`/api/workouts/plan/days/${el.dataset.id}`, { method: "DELETE" }); toast(t("deleted")); render();
    } else if (a === "move-ex") {
      await api(`/api/workouts/plan/exercises/${el.dataset.id}/move`, { method: "POST", body: { direction: el.dataset.dir } });
      render();
    } else if (a === "del-ex") { await api(`/api/workouts/plan/exercises/${el.dataset.id}`, { method: "DELETE" }); toast(t("deleted")); render(); }
    else if (a === "add-ex") {
      const key = document.getElementById(`add-${el.dataset.day}`).value;
      if (!key) return toast(t("pickExerciseOpt"));
      await api(`/api/workouts/plan/days/${el.dataset.day}/exercises`, { method: "POST", body: { exercise_key: key } });
      toast(t("added")); render();
    } else if (a === "pick-food") {
      state.selectedFood = state._foods.find((f) => f.id === Number(el.dataset.id));
      showSelectedFood();
    } else if (a === "pick-recent") {
      state.selectedFood = state._recent.find((f) => f.id === Number(el.dataset.id));
      showSelectedFood();
    } else if (a === "del-meal") { await api(`/api/meals/${el.dataset.id}`, { method: "DELETE" }); toast(t("deleted")); render(); }
  } catch (e) { toast(e.message); }
});

render();
