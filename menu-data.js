/* بيانات المنيو الافتراضية لمطعم شط العرب | Shatt Al-Arab */
window.SHATT_ARAB_DEFAULT_DATA = {
  restaurant: {
    nameAr: "مطعم شط العرب",
    nameEn: "Shatt Al-Arab",
    tagline: "أجود الأسماك البحرية والنهرية — مطبوخة وطازجة غير مطبوخة يومياً",
    aboutText:
      "في مطعم شط العرب ننتقي لكم يومياً أفخر أسماك الخليج العربي وشط العرب، لتصل إلى مائدتكم مطبوخة على أصولها البصرية (مسكوف، مشوي، مقلي، ومطبق) أو طازجة غير مطبوخة مع تنظيف وتقطيع مجاني.",
    phone: "0770 123 4567",
    whatsapp: "07726151606",
    deliveryFee: 3000,
    instagram: "shatt.alarab.fish",
    address: "البصرة، العشار – قرب كورنيش شط العرب",
    mapUrl: "https://www.openstreetmap.org/?mlat=30.5085&mlon=47.8260#map=16/30.5085/47.8260",
    workingHours: "يومياً من 10 صباحاً إلى 12 بعد منتصف الليل",
    deliveryInfo: "صالة عائلية مطلة على الشط + تجهيز وتوصيل الأسماك الطازجة والمطبوخة",
    heroImage: "/src/assets/images/basra_masgouf_carp_1796310703260.jpg",
    logoImage: "",
    bgColor: "#F7F6F4"
  },
  categories: [
    {
      id: "cat-river-cooked",
      name: "أسماك نهرية مطبوخة",
      image: "/src/assets/images/basra_masgouf_carp_1796310703260.jpg",
      order: 1
    },
    {
      id: "cat-marine-cooked",
      name: "أسماك بحرية مطبوخة",
      image: "/src/assets/images/basra_zubaidi_fried_1796310703588.jpg",
      order: 2
    },
    {
      id: "cat-raw-fresh",
      name: "أسماك طازجة غير مطبوخة",
      image: "/src/assets/images/basra_raw_fresh_fish_1796310704864.jpg",
      order: 3
    },
    {
      id: "cat-seafood",
      name: "روبيان ومأكولات بحرية",
      image: "/src/assets/images/basra_shrimp_seafood_1796310704642.jpg",
      order: 4
    },
    {
      id: "cat-mutabbaq",
      name: "مطبق ومقبلات بصرية",
      image: "/src/assets/images/basra_fish_mutabbaq_1796310706527.jpg",
      order: 5
    },
    {
      id: "cat-drinks",
      name: "مشروبات باردة",
      image: "/assets/images/drink-citrus-mint.jpg",
      order: 6
    }
  ],
  meals: [
    {
      id: "fish-1",
      name: "مسكوف الكطان البصري",
      description:
        "سمك كطان نهري حي مشوي على حطب الرمان والنار الهادئة بالطريقة البصرية الأصيلة مع الطماطم المشوية، البصل، العنبة البصرية، وخبز التنور الحار.",
      price: 24000,
      categoryId: "cat-river-cooked",
      image: "/src/assets/images/basra_masgouf_carp_1796310703260.jpg",
      origin: "نهري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك كطان نهري حي", "ملح بحري خشن", "ليمون طازج", "طماطم وبصل مشوي", "عنبة بصرية", "خبز تنور"],
      prepOptions: ["مسكوف حطب أصيل", "تتبيلة حارة بالثوم والليمون", "إضافة رز زعفران (+3,000 د.ع)"],
      visible: true,
      featured: true,
      order: 1
    },
    {
      id: "fish-2",
      name: "مسكوف البنّي العراقي",
      description:
        "سمك بنّي نهري فاخر بلحمه الأبيض الطري وقشرته المقرمشة على الجمر، يقدم مع حشوة التمر الهندي والطماطم المشوية والمخلل البصري.",
      price: 26000,
      categoryId: "cat-river-cooked",
      image: "/src/assets/images/basra_masgouf_carp_1796310703260.jpg",
      origin: "نهري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك بنّي نهري طازج", "صلصة تمر هندي", "كركم وبهارات بصرية", "بصل أحمر مشوي", "أوراق بقدونس"],
      prepOptions: ["مسكوف حطب كلاسيك", "مسكوف بحشوة التمر الهندي", "مقلي ومقمر بالتنور"],
      visible: true,
      featured: false,
      order: 2
    },
    {
      id: "fish-3",
      name: "سمك الشبوط النهري المشوي",
      description:
        "شبوط شط العرب الطازج مشوي بإتقان في التنور الطيني أو على الحطب مع تتبيلة الكمون والليمون والثوم والطرشي العراقي.",
      price: 17000,
      categoryId: "cat-river-cooked",
      image: "/src/assets/images/basra_saboor_grilled_1796310703986.jpg",
      origin: "نهري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك شبوط نهري", "ثوم مهروس", "كمون وكزبرة", "ليمون حامض", "طرشي وبصل أخضر"],
      prepOptions: ["شوي مسكوف على الحطب", "شوي فرن بالخضار", "مقلي مقرمش"],
      visible: true,
      featured: false,
      order: 3
    },
    {
      id: "fish-4",
      name: "سمك الحمري المقلي",
      description:
        "سمك حمري نهري متبل بالكركم والكزبرة الناشفة ومقلي حتى القرمشة الذهبية، يقدم مع الرز الأحمر والسلطة الخضراء.",
      price: 19000,
      categoryId: "cat-river-cooked",
      image: "/src/assets/images/basra_zubaidi_fried_1796310703588.jpg",
      origin: "نهري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك حمري نهري", "كركم عراقي", "كزبرة وكمون", "زيت نباتي نقي", "حامض وعنبة"],
      prepOptions: ["مقلي ذهبي مقرمش", "شوي بالفرن مع الليمون", "مع رز أحمر بصري"],
      visible: true,
      featured: false,
      order: 4
    },
    {
      id: "fish-5",
      name: "سمك الجري المشوي بالتتبيلة",
      description:
        "فيليه سمك جري نهري خالي من الشوك الصغير، متبل بدبس الرمان والثوم والأعشاب ومشوي على الفحم.",
      price: 18000,
      categoryId: "cat-river-cooked",
      image: "/src/assets/images/basra_saboor_grilled_1796310703986.jpg",
      origin: "نهري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك جري نهري", "دبس رمان", "ثوم وزيت زيتون", "بهارات سمك خاصة", "شرائح ليمون"],
      prepOptions: ["شوي فحم بدبس الرمان", "شوي فرن بالزبدة والثوم", "قطع فيليه مقلية"],
      visible: true,
      featured: false,
      order: 5
    },
    {
      id: "fish-6",
      name: "زبيدي بصري مقلي ذهبي",
      description:
        "ملك الأسماك البحرية في الخليج! سمك زبيدي طازج متبل بالبهارات البصرية والكركم والكمون ومقلي بإتقان، يقدم مع رز الزعفران والنومي بصرة.",
      price: 28000,
      categoryId: "cat-marine-cooked",
      image: "/src/assets/images/basra_zubaidi_fried_1796310703588.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك زبيدي بحري فاخر", "كركم وهيل وبهارات بصرية", "رز بسمتي بالزعفران", "نومي بصرة مجفف", "كزبرة خضراء"],
      prepOptions: ["مقلي تقليدي مقرمش", "شوي فرن بالزبدة والليمون", "مطبق زبيدي كامل"],
      visible: true,
      featured: true,
      order: 6
    },
    {
      id: "fish-7",
      name: "صبور مشوي على الفحم بالحشوة",
      description:
        "الأكلة البصرية الأشهر! سمك صبور الخليج المفتوح والمحشي بتتبيلة التمر الهندي الحامضة، الثوم، الكزبرة، والطماطم، مشوي على جمر الفحم.",
      price: 20000,
      categoryId: "cat-marine-cooked",
      image: "/src/assets/images/basra_saboor_grilled_1796310703986.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "قطعة",
      ingredients: ["سمك صبور بحري طازج", "تمر هندي بصري", "ثوم وكزبرة طازجة", "طماطم وبصل مفروم", "ليمون مشوي"],
      prepOptions: ["حشوة تمر هندي بصرية أصلية", "حشوة حارة بالفلفل البصري", "شوي خفيف بدون فلفل"],
      visible: true,
      featured: true,
      order: 7
    },
    {
      id: "fish-8",
      name: "هامور مشوي بالفرن",
      description:
        "سمك هامور الخليج بلحمه الأبيض المتماسك، متبل بعصير الليمون وزيت الزيتون وإكليل الجبل ومشوي بالفرن مع الخضار.",
      price: 25000,
      categoryId: "cat-marine-cooked",
      image: "/src/assets/images/basra_saboor_grilled_1796310703986.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك هامور بحري", "زيت زيتون وليمون", "إكليل الجبل وثوم", "بطاطا وفلفل ملون", "صلصة تارتار"],
      prepOptions: ["شوي فرن بالليمون والأعشاب", "صينية هامور بالطماطم والكزبرة", "قلي فيليه مقرمش"],
      visible: true,
      featured: false,
      order: 8
    },
    {
      id: "fish-9",
      name: "سبيطي بحري مشوي بالتنور",
      description:
        "سمك سبيطي بري طازج من مياه الفاو، مشوي بالتنور مع تتبيلة الشبت والثوم والكمون ليحافظ على عصارته الغنية.",
      price: 23000,
      categoryId: "cat-marine-cooked",
      image: "/src/assets/images/basra_masgouf_carp_1796310703260.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك سبيطي بحري", "شبنت طازج", "ثوم مهروس وليمون", "بهارات بصرية", "خبز تنور"],
      prepOptions: ["شوي تنور بالشبنت", "حشوة تمر هندي على الفحم", "قلي مع رز بالبصل"],
      visible: true,
      featured: false,
      order: 9
    },
    {
      id: "fish-10",
      name: "نويبي مقلي مقرمش",
      description:
        "سمك نويبي طازج منظف ومشرح، مقلي بالطريقة البصرية المقرمشة مع البطاطا المقلية، الطرشي، وصوص العنبة.",
      price: 18500,
      categoryId: "cat-marine-cooked",
      image: "/src/assets/images/basra_zubaidi_fried_1796310703588.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك نويبي بحري", "دقيق متبل بالكركم", "ثوم وكمون", "شرائح ليمون", "عنبة وطرشي"],
      prepOptions: ["مقلي مقرمش", "مشوي بالفرن", "مع رز أصفر بالزبيب"],
      visible: true,
      featured: false,
      order: 10
    },
    {
      id: "fish-11",
      name: "شانك بحري بالليمون والثوم",
      description:
        "سمك شانك طازج مشوي على الصاج بالزبدة والثوم وعصير الليمون الطازج مع أوراق الكزبرة.",
      price: 17500,
      categoryId: "cat-marine-cooked",
      image: "/src/assets/images/basra_saboor_grilled_1796310703986.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "كيلو",
      ingredients: ["سمك شانك بحري", "زبدة وثوم", "عصير ليمون طازج", "كزبرة خضراء", "فلفل أسود"],
      prepOptions: ["شوي صاج بالزبدة والليمون", "شوي فحم", "قلي مقرمش"],
      visible: true,
      featured: false,
      order: 11
    },
    {
      id: "fish-12",
      name: "زبيدي بحري طازج (غير مطبوخ)",
      description:
        "سمك زبيدي بحري طازج صيد اليوم من ميناء الفاو، غير مطبوخ — يُوزن حسب الطلب مع خدمة التنظيف والتشريح والتغليف الحراري مجاناً.",
      price: 23000,
      categoryId: "cat-raw-fresh",
      image: "/src/assets/images/basra_raw_fresh_fish_1796310704864.jpg",
      origin: "بحري",
      cookingState: "غير مطبوخ (طازج)",
      unit: "كيلو",
      ingredients: ["سمك زبيدي صيد اليوم", "تنظيف وتقشير مجاني", "تغليف مبرد محكم", "أكياس ثلج عند التوصيل"],
      prepOptions: ["تنظيف وتشريح للقلي (مجاني)", "تنظيف للشوي بدون تشريح", "سمك كامل بدون تنظيف"],
      visible: true,
      featured: true,
      order: 12
    },
    {
      id: "fish-13",
      name: "صبور بحري طازج (غير مطبوخ)",
      description:
        "سمك صبور بحري طازج سمين ومثالي للشوي على الفحم في المنزل، غير مطبوخ — يتوفر مفتوحاً أو منظفاً بالكامل حسب رغبتك.",
      price: 15000,
      categoryId: "cat-raw-fresh",
      image: "/src/assets/images/basra_raw_fresh_fish_1796310704864.jpg",
      origin: "بحري",
      cookingState: "غير مطبوخ (طازج)",
      unit: "كيلو",
      ingredients: ["سمك صبور طازج صيد الفجر", "تنظيف وفتح من الظهر مجاني", "خلطة حشوة جاهزة اختيارية"],
      prepOptions: ["تنظيف وفتح مسكوف للشوي (مجاني)", "تنظيف فقط بدون فتح", "بدون تنظيف (كامل بالثلج)"],
      visible: true,
      featured: false,
      order: 13
    },
    {
      id: "fish-14",
      name: "هامور وسبيطي طازج (غير مطبوخ)",
      description:
        "أسماك هامور أو سبيطي بحرية طازجة غير مطبوخة، يمكن تقطيعها ستيك أو فيليه خالي من العظم حسب الطلب.",
      price: 20000,
      categoryId: "cat-raw-fresh",
      image: "/src/assets/images/basra_raw_fresh_fish_1796310704864.jpg",
      origin: "بحري",
      cookingState: "غير مطبوخ (طازج)",
      unit: "كيلو",
      ingredients: ["سمك هامور / سبيطي طازج", "تقطيع ستيك أو فيليه مجاني", "تغليف مفرغ من الهواء"],
      prepOptions: ["تقطيع شرائح ستيك (مجاني)", "سحب فيليه بدون عظم", "فتح للشوي كامل"],
      visible: true,
      featured: false,
      order: 14
    },
    {
      id: "fish-15",
      name: "كطان وبنّي نهري حي (غير مطبوخ)",
      description:
        "سمك كطان أو بنّي نهري طازج من أحواض المياه الجارية، غير مطبوخ — يتم تجهيزه وفتحه كمسكوف أو تقطيعه فوراً قبل التوصيل.",
      price: 19500,
      categoryId: "cat-raw-fresh",
      image: "/src/assets/images/basra_raw_fresh_fish_1796310704864.jpg",
      origin: "نهري",
      cookingState: "غير مطبوخ (طازج)",
      unit: "كيلو",
      ingredients: ["سمك كطان / بنّي نهري حي", "فتح مسكوف احترافي", "إزالة القشور والتنظيف مجاناً"],
      prepOptions: ["فتح مسكوف جاهز للشوي (مجاني)", "تقطيع شرائح للقلي", "تنظيف كامل بدون تقطيع"],
      visible: true,
      featured: false,
      order: 15
    },
    {
      id: "fish-16",
      name: "شبوط نهري طازج (غير مطبوخ)",
      description:
        "سمك شبوط نهري طازج غير مطبوخ بمختلف الأوزان العائلية، مع خدمة التنظيف والفتح المجاني والتوصيل المبرد.",
      price: 11500,
      categoryId: "cat-raw-fresh",
      image: "/src/assets/images/basra_raw_fresh_fish_1796310704864.jpg",
      origin: "نهري",
      cookingState: "غير مطبوخ (طازج)",
      unit: "كيلو",
      ingredients: ["سمك شبوط نهري طازج", "تنظيف مجاني", "ملح وليمون للتتبيل المنزلي"],
      prepOptions: ["فتح مسكوف للشوي (مجاني)", "تقطيع للقلي", "كامل بدون تنظيف"],
      visible: true,
      featured: false,
      order: 16
    },
    {
      id: "fish-17",
      name: "روبيان الخليج طازج (غير مطبوخ)",
      description:
        "روبيان بحري جامبو طازج غير مطبوخ من مياه الخليج، متوفر بقشره أو مقشر ومنظف من الخيط الرملي جاهز للطبخ.",
      price: 21000,
      categoryId: "cat-raw-fresh",
      image: "/src/assets/images/basra_shrimp_seafood_1796310704642.jpg",
      origin: "بحري",
      cookingState: "غير مطبوخ (طازج)",
      unit: "كيلو",
      ingredients: ["روبيان جامبو طازج", "تنظيف الخيط الرملي مجاناً", "تغليف مبرد"],
      prepOptions: ["تقشير وتنظيف كامل (مجاني)", "تنظيف مع إبقاء الذيل للشوي", "كامل بقشره بدون تنظيف"],
      visible: true,
      featured: false,
      order: 17
    },
    {
      id: "fish-18",
      name: "روبيان مشوي بالثوم والزبدة",
      description:
        "قطع روبيان جامبو مشوية على الصاج مع الزبدة، الثوم، عصير الليمون، والكزبرة الطازجة، تقدم مع صوص التارتار والبطاطا.",
      price: 19500,
      categoryId: "cat-seafood",
      image: "/src/assets/images/basra_shrimp_seafood_1796310704642.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "صحن",
      ingredients: ["روبيان الخليج الجامبو", "زبدة وثوم طازج", "كزبرة خضراء", "ليمون مشوي", "صوص تارتار"],
      prepOptions: ["شوي بالزبدة والثوم", "حار بالتتبيلة البصرية", "مقلي مقرمش بصلصة الديناميت"],
      visible: true,
      featured: true,
      order: 18
    },
    {
      id: "fish-19",
      name: "صينية شط العرب البحرية",
      description:
        "صينية عائلية متكاملة تجمع الروبيان المشوي، القبقب (السلطعون) المتبل، حلقات الكاليماري المقرمشة، وفيليه الهامور مع الرز والصلصات.",
      price: 38000,
      categoryId: "cat-seafood",
      image: "/src/assets/images/basra_shrimp_seafood_1796310704642.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "صينية",
      ingredients: ["روبيان جامبو", "قبقب الخليج المتبل", "كاليماري مقرمش", "فيليه هامور", "رز زعفران وصلصات"],
      prepOptions: ["مشكّل مشوي ومقلي", "حار بالسبايسي كاجون", "كلاسيك بالثوم والليمون"],
      visible: true,
      featured: false,
      order: 19
    },
    {
      id: "fish-20",
      name: "قبقب (سلطعون) الخليج المتبل",
      description:
        "قبقب بحري طازج مطهو بخلطة الكاري البصرية، الفلفل الحلو، الزنجبيل، والليمون العماني.",
      price: 18000,
      categoryId: "cat-seafood",
      image: "/src/assets/images/basra_shrimp_seafood_1796310704642.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "صحن",
      ingredients: ["قبقب الخليج الطازج", "زنجبيل وثوم", "نومي بصرة", "فلفل أسود وكركم", "كزبرة"],
      prepOptions: ["مشوي بالزبدة والأعشاب", "مطبوخ بصلصة الكاري الحارة", "مسلوق بالليمون والملح"],
      visible: true,
      featured: false,
      order: 20
    },
    {
      id: "fish-21",
      name: "مطبق زبيدي بصري أصيل",
      description:
        "طبق بصري تراثي من سمك الزبيدي المقلي المحمر فوق رز بسمتي بالبصل المكرمل، الهيل، النومي بصرة، والزعفران مع الدقوس والطرشي.",
      price: 22000,
      categoryId: "cat-mutabbaq",
      image: "/src/assets/images/basra_fish_mutabbaq_1796310706527.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "نفر",
      ingredients: ["سمك زبيدي مقلي", "رز بسمتي عنبر", "بصل مكرمل وزعفران", "نومي بصرة وهيل", "دقوس وطرشي بصري"],
      prepOptions: ["تقديم مع دقوس حار", "تقديم مع مرقة بامية أو تمر هندي", "زيادة حشوة بصل وزبيب"],
      visible: true,
      featured: true,
      order: 21
    },
    {
      id: "fish-22",
      name: "مطبق هامور بالزعفران",
      description:
        "قطعة فيليه هامور متبلة ومقلية بالزبدة، تقدم على رز الزعفران والبصل المقرمش مع السمبوسة الذهبية وسلطة الجرجير بالرمان.",
      price: 19500,
      categoryId: "cat-mutabbaq",
      image: "/src/assets/images/basra_fish_mutabbaq_1796310706527.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "نفر",
      ingredients: ["فيليه هامور بحري", "رز بالزعفران", "سمبوسة مقرمشة", "سلطة جرجير ورمان", "طرشي مشكل"],
      prepOptions: ["مع دقوس بصلصة الطماطم", "مع صوص التارتار بالليمون", "شوي بدون قلي"],
      visible: true,
      featured: false,
      order: 22
    },
    {
      id: "fish-23",
      name: "مرقة روبيان بصرية مع التمن",
      description:
        "مرقة روبيان غنية بالطماطم، النومي بصرة، الثوم، والكزبرة الخضراء، تقدم ساخنة مع تمن الشعيرية أو الرز الأبيض.",
      price: 16500,
      categoryId: "cat-mutabbaq",
      image: "/src/assets/images/basra_fish_mutabbaq_1796310706527.jpg",
      origin: "بحري",
      cookingState: "مطبوخ",
      unit: "نفر",
      ingredients: ["روبيان الخليج", "نومي بصرة", "كزبرة وثوم", "طماطم بصرية", "تمن أبيض"],
      prepOptions: ["مرقة معتدلة التوابل", "مرقة حارة بالفلفل", "مع تمن زعفران"],
      visible: true,
      featured: false,
      order: 23
    },
    {
      id: "fish-24",
      name: "شاي نومي بصرة مثلج بالنعناع",
      description:
        "مشروب بصري منعش من الليمون البصري المجفف مع أوراق النعناع الطازجة والثلج المجروش، مثالي مع وجبات الأسماك.",
      price: 3000,
      categoryId: "cat-drinks",
      image: "/assets/images/drink-citrus-mint.jpg",
      origin: "مشروبات",
      cookingState: "بارد / مشروب",
      unit: "كأس",
      ingredients: ["نومي بصرة أصلي", "نعناع طازج", "شرائح ليمون", "ثلج مجروش"],
      prepOptions: ["سكر معتدل", "بدون سكر", "زيادة ليمون ونعناع"],
      visible: true,
      featured: false,
      order: 24
    },
    {
      id: "fish-25",
      name: "موهيتو حمضيات ونعناع",
      description:
        "كوكتيل بارد فوار من عصير الليمون والبرتقال الطازج مع النعناع الأخضر لإحساس منعش بعد المشويات.",
      price: 4000,
      categoryId: "cat-drinks",
      image: "/assets/images/drink-citrus-mint.jpg",
      origin: "مشروبات",
      cookingState: "بارد / مشروب",
      unit: "كأس",
      ingredients: ["عصير ليمون طازج", "شرائح برتقال", "أوراق نعناع", "صودا باردة"],
      prepOptions: ["ثلج كثير", "ثلج خفيف"],
      visible: true,
      featured: false,
      order: 25
    }
  ]
};
