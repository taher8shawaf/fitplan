"""Built-in foods. Values are approximate, per 100 g.

Plain foods follow common USDA figures. Mixed dishes (kabsa, mansaf, tagine...) vary a lot
from kitchen to kitchen, so their numbers are typical values for a home or restaurant
portion; the app labels that category as approximate.

On startup, foods missing from the database are added and the category of existing
built-in foods is filled in. Existing rows keep their id, so logged meals stay intact.
"""

from sqlmodel import Session, select

from app.models import Food

# Categories, in the order the food page shows them.
CATEGORIES = [
    "protein", "dairy", "grains", "legumes", "veg", "fruit", "nuts", "fats",
    "dishes", "fastfood", "snacks", "drinks", "supplements",
]  # fmt: skip

# (name_ar, name_en, kcal, protein, carbs, fat, serving_g, serving_ar, serving_en, category)
FOODS = [
    # ---------------------------------------------------------------- the original 37
    ("رز أبيض مطبوخ", "White rice, cooked", 130, 2.7, 28.2, 0.3, 150, "صحن صغير", "small plate", "grains"),
    ("صدر دجاج مشوي", "Grilled chicken breast", 165, 31, 0, 3.6, 150, "قطعة", "piece", "protein"),
    ("بيض كامل", "Whole egg", 143, 12.6, 0.7, 9.5, 50, "حبة", "egg", "protein"),
    ("بياض بيض", "Egg white", 52, 10.9, 0.7, 0.2, 33, "حبة", "egg white", "protein"),
    ("شوفان", "Oats", 389, 16.9, 66.3, 6.9, 40, "نص كوب", "1/2 cup", "grains"),
    ("تمر", "Dates", 277, 1.8, 75, 0.2, 24, "حبة", "date", "fruit"),
    ("لبنة", "Labneh", 160, 8.5, 4.5, 12, 30, "ملعقتين", "2 tbsp", "dairy"),
    ("حمص", "Hummus", 166, 7.9, 14.3, 9.6, 50, "ربع كوب", "1/4 cup", "dishes"),
    ("فلافل", "Falafel", 333, 13.3, 31.8, 17.8, 17, "حبة", "piece", "dishes"),
    ("فول مدمس", "Foul medames", 110, 7.6, 19.6, 0.4, 150, "صحن صغير", "small bowl", "legumes"),
    ("عدس مطبوخ", "Lentils, cooked", 116, 9, 20.1, 0.4, 150, "صحن صغير", "small bowl", "legumes"),
    ("خبز عربي أبيض", "White pita bread", 275, 9.1, 55.7, 1.2, 60, "رغيف", "pita", "grains"),
    ("خبز عربي بر", "Whole wheat pita", 266, 9.8, 55, 2.6, 60, "رغيف", "pita", "grains"),
    ("مكرونة مطبوخة", "Pasta, cooked", 158, 5.8, 30.9, 0.9, 150, "صحن صغير", "small plate", "grains"),
    ("بطاطس مسلوقة", "Potato, boiled", 87, 1.9, 20.1, 0.1, 150, "حبة متوسطة", "medium potato", "veg"),
    ("بطاطا حلوة مسلوقة", "Sweet potato, boiled", 76, 1.4, 17.7, 0.1, 150, "حبة متوسطة", "medium", "veg"),
    ("سلمون", "Salmon", 208, 20, 0, 13, 150, "قطعة", "fillet", "protein"),
    ("تونة معلبة بالماء", "Canned tuna in water", 116, 25.5, 0, 0.8, 120, "علبة", "can", "protein"),
    ("لحم بقري مفروم مطبوخ", "Lean ground beef, cooked", 217, 26.1, 0, 11.8, 150, "حصة", "portion", "protein"),
    ("لحم غنم مطبوخ", "Lamb, cooked", 294, 25.6, 0, 20.9, 150, "حصة", "portion", "protein"),
    ("كبسة دجاج", "Chicken kabsa", 170, 9.5, 20, 5.5, 350, "صحن", "plate", "dishes"),
    ("شاورما دجاج ساندويتش", "Chicken shawarma wrap", 220, 12, 22, 9, 250, "ساندويتش", "wrap", "fastfood"),
    ("زبادي يوناني قليل الدسم", "Greek yogurt, low fat", 59, 10.2, 3.6, 0.4, 170, "علبة", "cup", "dairy"),
    ("حليب كامل الدسم", "Whole milk", 61, 3.2, 4.8, 3.3, 240, "كوب", "cup", "dairy"),
    ("حليب قليل الدسم", "Low-fat milk", 42, 3.4, 5, 1, 240, "كوب", "cup", "dairy"),
    ("جبن قريش", "Cottage cheese", 98, 11.1, 3.4, 4.3, 100, "نص كوب", "1/2 cup", "dairy"),
    ("جبن شيدر", "Cheddar cheese", 403, 24.9, 1.3, 33.1, 28, "شريحة", "slice", "dairy"),
    ("بروتين واي", "Whey protein", 400, 80, 8, 6, 30, "سكوب", "scoop", "supplements"),
    ("موز", "Banana", 89, 1.1, 22.8, 0.3, 118, "حبة", "banana", "fruit"),
    ("تفاح", "Apple", 52, 0.3, 13.8, 0.2, 182, "حبة", "apple", "fruit"),
    ("أفوكادو", "Avocado", 160, 2, 8.5, 14.7, 100, "نص حبة", "1/2 avocado", "fruit"),
    ("بروكلي مطبوخ", "Broccoli, cooked", 35, 2.4, 7.2, 0.4, 100, "كوب", "cup", "veg"),
    ("سلطة خضار", "Mixed salad (cucumber, tomato)", 18, 0.8, 3.9, 0.2, 150, "صحن", "bowl", "veg"),
    ("لوز", "Almonds", 579, 21.2, 21.6, 49.9, 28, "حفنة", "handful", "nuts"),
    ("زبدة فول سوداني", "Peanut butter", 588, 25, 20, 50, 16, "ملعقة كبيرة", "tbsp", "nuts"),
    ("زيت زيتون", "Olive oil", 884, 0, 0, 100, 13, "ملعقة كبيرة", "tbsp", "fats"),
    ("عسل", "Honey", 304, 0.3, 82.4, 0, 21, "ملعقة كبيرة", "tbsp", "fats"),
    # ---------------------------------------------------------------- meat, chicken, fish, eggs
    ("فخذ دجاج مشوي بدون جلد", "Grilled chicken thigh, skinless", 209, 26, 0, 10.9, 120, "قطعة", "thigh", "protein"),
    ("دجاج مشوي مع الجلد", "Roast chicken with skin", 239, 27.3, 0, 13.6, 200, "ربع دجاجة", "1/4 chicken", "protein"),
    ("صدر ديك رومي", "Turkey breast, roasted", 135, 30, 0, 1, 100, "حصة", "portion", "protein"),
    ("ستيك لحم بقري", "Beef steak, grilled", 250, 26, 0, 15.5, 200, "قطعة", "steak", "protein"),
    ("لحم بقري مفروم 20% دهن مطبوخ", "Ground beef 80/20, cooked", 254, 25.6, 0, 16.3, 150, "حصة", "portion", "protein"),
    ("كبدة دجاج مطبوخة", "Chicken liver, cooked", 167, 24.5, 0.9, 6.5, 100, "حصة", "portion", "protein"),
    ("كفتة لحم مشوية", "Grilled kofta", 245, 18, 3, 18, 100, "سيخ ونص", "1.5 skewers", "protein"),
    ("شيش طاووق", "Shish tawook", 160, 24, 3, 6, 150, "سيخ", "skewer", "protein"),
    ("سمك بلطي مشوي", "Tilapia, grilled", 128, 26, 0, 2.7, 150, "قطعة", "fillet", "protein"),
    ("سمك هامور مشوي", "Grouper, grilled", 118, 24.8, 0, 1.3, 150, "قطعة", "fillet", "protein"),
    ("جمبري مطبوخ", "Shrimp, cooked", 99, 24, 0.2, 0.3, 100, "حصة", "portion", "protein"),
    ("سردين معلب بالزيت", "Sardines in oil, canned", 208, 24.6, 0, 11.5, 90, "علبة", "can", "protein"),
    ("تونة معلبة بالزيت", "Canned tuna in oil", 198, 29, 0, 8.2, 120, "علبة", "can", "protein"),
    ("سلمون مدخن", "Smoked salmon", 117, 18.3, 0, 4.3, 60, "حصة", "portion", "protein"),
    ("بيض مسلوق", "Boiled egg", 155, 12.6, 1.1, 10.6, 50, "حبة", "egg", "protein"),
    ("بيض مقلي", "Fried egg", 196, 13.6, 0.8, 14.8, 46, "حبة", "egg", "protein"),
    ("سجق (سوجوك)", "Sucuk (beef sausage)", 400, 20, 2, 35, 50, "حصة", "portion", "protein"),
    ("مرتديلا دجاج", "Chicken mortadella", 200, 13, 5, 14, 30, "شريحتين", "2 slices", "protein"),
    # ---------------------------------------------------------------- dairy
    ("زبادي كامل الدسم", "Plain yogurt, whole milk", 61, 3.5, 4.7, 3.3, 170, "علبة", "cup", "dairy"),
    ("زبادي قليل الدسم", "Plain yogurt, low fat", 63, 5.3, 7, 1.6, 170, "علبة", "cup", "dairy"),
    ("زبادي عالي البروتين (سكير)", "High-protein yogurt (skyr)", 63, 11, 4, 0.2, 150, "علبة", "cup", "dairy"),
    ("جبنة بيضاء (فيتا)", "White cheese (feta)", 264, 14.2, 4.1, 21.3, 30, "قطعة", "piece", "dairy"),
    ("جبنة حلوم", "Halloumi", 321, 21, 2.2, 25, 40, "شريحتين", "2 slices", "dairy"),
    ("جبنة عكاوي", "Akkawi cheese", 250, 19, 2, 18, 30, "قطعة", "piece", "dairy"),
    ("جبنة موزاريلا", "Mozzarella", 280, 28, 3.1, 17, 30, "قطعة", "piece", "dairy"),
    ("جبنة قشقوان", "Kashkaval cheese", 360, 26, 1, 28, 30, "شريحة", "slice", "dairy"),
    ("جبنة مثلثات", "Spreadable cheese wedge", 240, 10, 6, 20, 17, "مثلث", "wedge", "dairy"),
    ("قشطة (قيمق)", "Clotted cream (kaymak)", 350, 2.5, 3, 37, 30, "ملعقتين", "2 tbsp", "dairy"),
    # ---------------------------------------------------------------- bread, rice, grains
    ("رز بسمتي مطبوخ", "Basmati rice, cooked", 121, 3.5, 25.2, 0.4, 150, "صحن صغير", "small plate", "grains"),
    ("رز بني مطبوخ", "Brown rice, cooked", 123, 2.7, 25.6, 1, 150, "صحن صغير", "small plate", "grains"),
    ("برغل مطبوخ", "Bulgur, cooked", 83, 3.1, 18.6, 0.2, 150, "صحن صغير", "small plate", "grains"),
    ("كسكس مطبوخ", "Couscous, cooked", 112, 3.8, 23.2, 0.2, 150, "صحن صغير", "small plate", "grains"),
    ("كينوا مطبوخة", "Quinoa, cooked", 120, 4.4, 21.3, 1.9, 150, "صحن صغير", "small plate", "grains"),
    ("فريكة مطبوخة", "Freekeh, cooked", 120, 4.5, 23, 0.8, 150, "صحن صغير", "small plate", "grains"),
    ("مكرونة بر مطبوخة", "Whole wheat pasta, cooked", 149, 6, 30, 1.7, 150, "صحن صغير", "small plate", "grains"),
    ("شعيرية مطبوخة", "Vermicelli, cooked", 130, 4, 26, 1, 100, "صحن صغير", "small bowl", "grains"),
    ("خبز توست أبيض", "White toast bread", 265, 9, 49, 3.2, 25, "شريحة", "slice", "grains"),
    ("خبز توست بر", "Whole wheat toast", 247, 13, 41, 3.4, 28, "شريحة", "slice", "grains"),
    ("خبز صامولي", "Samoon bread", 270, 9, 53, 2.5, 90, "حبة", "roll", "grains"),
    ("خبز تميس", "Tamees bread", 280, 9, 56, 2.5, 120, "رغيف", "loaf", "grains"),
    ("باغيت فرنسي", "Baguette", 270, 10.8, 51.9, 2.4, 60, "قطعة", "piece", "grains"),
    ("خبز تركي", "Turkish bread (ekmek)", 265, 9, 52, 2, 50, "شريحة سميكة", "thick slice", "grains"),
    ("سميت (كعك بالسمسم)", "Simit", 320, 10, 55, 7, 100, "حبة", "simit", "grains"),
    ("خبز مغربي (خبز الدار)", "Moroccan bread (khobz)", 260, 8.5, 52, 2, 100, "ربع رغيف", "quarter loaf", "grains"),
    ("مسمن", "Msemen", 340, 7, 45, 15, 80, "حبة", "piece", "grains"),
    ("حرشة", "Harcha", 350, 7, 50, 13, 70, "حبة", "piece", "grains"),
    ("كورن فليكس", "Corn flakes", 357, 7.5, 84, 0.4, 30, "كوب", "cup", "grains"),
    ("جرانولا", "Granola", 471, 10, 64, 20, 50, "نص كوب", "1/2 cup", "grains"),
    ("كرواسون", "Croissant", 406, 8.2, 45.8, 21, 60, "حبة", "croissant", "grains"),
    # ---------------------------------------------------------------- legumes
    ("حمص حب مسلوق", "Chickpeas, boiled", 164, 8.9, 27.4, 2.6, 150, "صحن صغير", "small bowl", "legumes"),
    ("فاصوليا حمراء مطبوخة", "Kidney beans, cooked", 127, 8.7, 22.8, 0.5, 150, "صحن صغير", "small bowl", "legumes"),
    ("فاصوليا بيضاء مطبوخة", "White beans, cooked", 139, 9.7, 25, 0.4, 150, "صحن صغير", "small bowl", "legumes"),
    ("فول الصويا الأخضر (إدامامي)", "Edamame", 121, 11.9, 8.9, 5.2, 100, "كوب", "cup", "legumes"),
    ("توفو", "Tofu", 76, 8, 1.9, 4.8, 100, "حصة", "portion", "legumes"),
    # ---------------------------------------------------------------- vegetables
    ("خيار", "Cucumber", 15, 0.7, 3.6, 0.1, 100, "حبة", "cucumber", "veg"),
    ("طماطم", "Tomato", 18, 0.9, 3.9, 0.2, 123, "حبة", "tomato", "veg"),
    ("خس", "Lettuce", 15, 1.4, 2.9, 0.2, 50, "كوب", "cup", "veg"),
    ("جرجير", "Arugula", 25, 2.6, 3.7, 0.7, 30, "حفنة", "handful", "veg"),
    ("جزر", "Carrot", 41, 0.9, 9.6, 0.2, 61, "حبة", "carrot", "veg"),
    ("فلفل رومي", "Bell pepper", 31, 1, 6, 0.3, 120, "حبة", "pepper", "veg"),
    ("بصل", "Onion", 40, 1.1, 9.3, 0.1, 110, "حبة", "onion", "veg"),
    ("سبانخ مطبوخة", "Spinach, cooked", 23, 3, 3.8, 0.3, 100, "كوب", "cup", "veg"),
    ("كوسا مطبوخة", "Zucchini, cooked", 17, 1.2, 3.1, 0.3, 150, "صحن صغير", "small bowl", "veg"),
    ("باذنجان مشوي", "Eggplant, grilled", 35, 0.8, 8.7, 0.2, 150, "صحن صغير", "small bowl", "veg"),
    ("قرنبيط مطبوخ", "Cauliflower, cooked", 23, 1.8, 4.1, 0.5, 100, "كوب", "cup", "veg"),
    ("ملفوف", "Cabbage", 25, 1.3, 5.8, 0.1, 100, "كوب", "cup", "veg"),
    ("فطر", "Mushrooms", 22, 3.1, 3.3, 0.3, 70, "كوب", "cup", "veg"),
    ("بامية مطبوخة", "Okra, cooked", 22, 1.9, 4.5, 0.2, 100, "كوب", "cup", "veg"),
    ("فاصوليا خضراء مطبوخة", "Green beans, cooked", 35, 1.9, 7.9, 0.3, 100, "كوب", "cup", "veg"),
    ("بازلاء مطبوخة", "Green peas, cooked", 84, 5.4, 15.6, 0.2, 100, "كوب", "cup", "veg"),
    ("ذرة مسلوقة", "Sweet corn, boiled", 96, 3.4, 21, 1.5, 150, "كوز", "cob", "veg"),
    # ---------------------------------------------------------------- fruit
    ("برتقال", "Orange", 47, 0.9, 11.8, 0.1, 130, "حبة", "orange", "fruit"),
    ("فراولة", "Strawberries", 32, 0.7, 7.7, 0.3, 150, "كوب", "cup", "fruit"),
    ("عنب", "Grapes", 69, 0.7, 18.1, 0.2, 150, "كوب", "cup", "fruit"),
    ("بطيخ", "Watermelon", 30, 0.6, 7.6, 0.2, 280, "شريحة", "slice", "fruit"),
    ("شمام", "Cantaloupe", 34, 0.8, 8.2, 0.2, 160, "شريحة", "slice", "fruit"),
    ("مانجو", "Mango", 60, 0.8, 15, 0.4, 165, "كوب", "cup", "fruit"),
    ("رمان", "Pomegranate", 83, 1.7, 18.7, 1.2, 87, "نص حبة", "1/2 fruit", "fruit"),
    ("تين", "Fig", 74, 0.8, 19.2, 0.3, 50, "حبة", "fig", "fruit"),
    ("كيوي", "Kiwi", 61, 1.1, 14.7, 0.5, 69, "حبة", "kiwi", "fruit"),
    ("أناناس", "Pineapple", 50, 0.5, 13.1, 0.1, 165, "كوب", "cup", "fruit"),
    ("خوخ", "Peach", 39, 0.9, 9.5, 0.3, 150, "حبة", "peach", "fruit"),
    ("إجاص", "Pear", 57, 0.4, 15.2, 0.1, 178, "حبة", "pear", "fruit"),
    ("مشمش", "Apricot", 48, 1.4, 11.1, 0.4, 35, "حبة", "apricot", "fruit"),
    ("توت أزرق", "Blueberries", 57, 0.7, 14.5, 0.3, 150, "كوب", "cup", "fruit"),
    ("زبيب", "Raisins", 299, 3.1, 79, 0.5, 30, "حفنة", "handful", "fruit"),
    ("مشمش مجفف", "Dried apricots", 241, 3.4, 62.6, 0.5, 30, "5 حبات", "5 pieces", "fruit"),
    ("تين مجفف", "Dried figs", 249, 3.3, 63.9, 0.9, 30, "حبتين", "2 figs", "fruit"),
    # ---------------------------------------------------------------- nuts and seeds
    ("جوز", "Walnuts", 654, 15.2, 13.7, 65.2, 28, "حفنة", "handful", "nuts"),
    ("كاجو", "Cashews", 553, 18.2, 30.2, 43.9, 28, "حفنة", "handful", "nuts"),
    ("فستق حلبي", "Pistachios", 560, 20.2, 27.2, 45.3, 28, "حفنة", "handful", "nuts"),
    ("فول سوداني محمص", "Roasted peanuts", 585, 23.7, 21.5, 49.7, 28, "حفنة", "handful", "nuts"),
    ("بزر دوار الشمس", "Sunflower seeds", 584, 20.8, 20, 51.5, 30, "حفنة", "handful", "nuts"),
    ("بذور الشيا", "Chia seeds", 486, 16.5, 42.1, 30.7, 15, "ملعقة كبيرة", "tbsp", "nuts"),
    ("بذور الكتان", "Flaxseeds", 534, 18.3, 28.9, 42.2, 10, "ملعقة كبيرة", "tbsp", "nuts"),
    ("طحينة", "Tahini", 595, 17, 21, 53.8, 15, "ملعقة كبيرة", "tbsp", "nuts"),
    # ---------------------------------------------------------------- fats, spreads, extras
    ("زبدة", "Butter", 717, 0.9, 0.1, 81, 10, "قطعة صغيرة", "pat", "fats"),
    ("زيت نباتي", "Vegetable oil", 884, 0, 0, 100, 13, "ملعقة كبيرة", "tbsp", "fats"),
    ("مايونيز", "Mayonnaise", 680, 1, 0.6, 75, 15, "ملعقة كبيرة", "tbsp", "fats"),
    ("كاتشب", "Ketchup", 101, 1, 27, 0.1, 17, "ملعقة كبيرة", "tbsp", "fats"),
    ("زيتون", "Olives", 115, 0.8, 6.3, 10.7, 30, "10 حبات", "10 olives", "fats"),
    ("مربى", "Jam", 278, 0.4, 69, 0.1, 20, "ملعقة كبيرة", "tbsp", "fats"),
    ("دبس التمر", "Date syrup", 285, 1.5, 75, 0.1, 20, "ملعقة كبيرة", "tbsp", "fats"),
    ("سكر", "Sugar", 387, 0, 100, 0, 4, "ملعقة صغيرة", "tsp", "fats"),
    ("نوتيلا", "Hazelnut chocolate spread", 539, 6.3, 57.5, 30.9, 20, "ملعقة كبيرة", "tbsp", "fats"),
    # ---------------------------------------------------------------- dishes (typical values)
    ("مندي دجاج", "Chicken mandi", 165, 11, 17, 5.5, 400, "صحن", "plate", "dishes"),
    ("كبسة لحم", "Lamb kabsa", 185, 10, 19, 7.5, 350, "صحن", "plate", "dishes"),
    ("منسف", "Mansaf", 190, 11, 16, 9, 400, "صحن", "plate", "dishes"),
    ("مقلوبة", "Maqluba", 155, 6, 20, 6, 350, "صحن", "plate", "dishes"),
    ("برياني دجاج", "Chicken biryani", 170, 9, 20, 6, 350, "صحن", "plate", "dishes"),
    ("ملوخية بالدجاج", "Molokhia with chicken", 70, 6, 5, 3, 300, "صحن", "bowl", "dishes"),
    ("تبولة", "Tabbouleh", 120, 2, 13, 7, 150, "صحن صغير", "small bowl", "dishes"),
    ("فتوش", "Fattoush", 90, 1.7, 9, 5.5, 150, "صحن صغير", "small bowl", "dishes"),
    ("متبل (بابا غنوج)", "Baba ghanoush", 120, 2.5, 9, 8.5, 60, "ربع كوب", "1/4 cup", "dishes"),
    ("ورق عنب محشي", "Stuffed grape leaves", 140, 2.5, 18, 6.5, 20, "حبة", "piece", "dishes"),
    ("كوسا محشي", "Stuffed zucchini", 110, 5, 12, 4.5, 150, "حبتين", "2 pieces", "dishes"),
    ("كبة مقلية", "Fried kibbeh", 270, 12, 23, 15, 60, "حبة", "piece", "dishes"),
    ("مسخن", "Musakhan", 250, 14, 20, 13, 250, "قطعة", "piece", "dishes"),
    ("مناقيش زعتر", "Za'atar manakish", 330, 7, 40, 16, 120, "رغيف", "piece", "dishes"),
    ("مناقيش جبنة", "Cheese manakish", 310, 13, 33, 14, 140, "رغيف", "piece", "dishes"),
    ("فطيرة جبنة", "Cheese fatayer", 300, 11, 33, 14, 100, "حبة", "piece", "dishes"),
    ("سمبوسة لحم", "Meat sambousek", 290, 9, 25, 17, 40, "حبة", "piece", "dishes"),
    ("شوربة عدس", "Lentil soup", 60, 3.5, 9.5, 1, 300, "صحن", "bowl", "dishes"),
    ("شوربة دجاج بالشعيرية", "Chicken noodle soup", 40, 3, 4, 1.2, 300, "صحن", "bowl", "dishes"),
    ("شكشوكة", "Shakshuka", 100, 6, 6, 6.5, 250, "صحن", "plate", "dishes"),
    ("كشري", "Koshari", 170, 5.5, 30, 3.2, 400, "صحن", "plate", "dishes"),
    ("معكرونة بالبشاميل", "Pasta bechamel", 190, 9, 17, 9.5, 300, "قطعة", "piece", "dishes"),
    ("حريرة", "Harira", 60, 3, 8.5, 1.5, 300, "صحن", "bowl", "dishes"),
    ("طاجين دجاج بالزيتون", "Chicken tagine with olives", 140, 13, 4, 8, 300, "صحن", "plate", "dishes"),
    ("كسكس بالخضار واللحم", "Couscous with meat and vegetables", 150, 8, 19, 4.5, 400, "صحن", "plate", "dishes"),
    ("بسطيلة دجاج", "Chicken pastilla", 280, 12, 25, 14.5, 150, "قطعة", "piece", "dishes"),
    ("دونر كباب (لحم)", "Doner kebab meat", 215, 17, 3, 15, 150, "حصة", "portion", "dishes"),
    ("أضنة كباب", "Adana kebab", 270, 17, 1, 22, 150, "سيخ", "skewer", "dishes"),
    ("إسكندر كباب", "Iskender kebab", 190, 11, 13, 10.5, 350, "صحن", "plate", "dishes"),
    ("لحم بعجين (لحمجون)", "Lahmacun", 230, 10, 31, 7.5, 120, "حبة", "piece", "dishes"),
    ("بيده بالجبنة", "Cheese pide", 270, 11, 33, 10, 200, "قطعة", "piece", "dishes"),
    ("مانتي", "Manti", 190, 8, 25, 6.5, 250, "صحن", "plate", "dishes"),
    ("منمن", "Menemen", 110, 6, 4, 8, 250, "صحن", "plate", "dishes"),
    # ---------------------------------------------------------------- fast food
    ("برجر لحم", "Beef burger", 255, 13, 26, 11, 220, "ساندويتش", "burger", "fastfood"),
    ("تشيز برجر", "Cheeseburger", 265, 14, 24, 12.5, 120, "ساندويتش", "burger", "fastfood"),
    ("بيتزا مارغريتا", "Margherita pizza", 266, 11, 33, 10, 107, "شريحة", "slice", "fastfood"),
    ("بيتزا بيبروني", "Pepperoni pizza", 290, 12, 32, 13, 110, "شريحة", "slice", "fastfood"),
    ("ناجتس دجاج", "Chicken nuggets", 296, 15, 16, 19, 100, "6 قطع", "6 pieces", "fastfood"),
    ("دجاج مقلي (بروستد)", "Fried chicken (broasted)", 260, 22, 9, 15, 150, "قطعة", "piece", "fastfood"),
    ("ساندويتش فلافل", "Falafel sandwich", 230, 7, 30, 9, 250, "ساندويتش", "sandwich", "fastfood"),
    ("هوت دوج", "Hot dog", 290, 10, 24, 17, 100, "حبة", "hot dog", "fastfood"),
    ("بطاطس مقلية", "French fries", 312, 3.4, 41, 15, 117, "حصة وسط", "medium serving", "fastfood"),
    ("شاورما لحم ساندويتش", "Beef shawarma wrap", 240, 13, 21, 11.5, 250, "ساندويتش", "wrap", "fastfood"),
    # ---------------------------------------------------------------- snacks and sweets
    ("شيبس بطاطس", "Potato chips", 536, 7, 53, 34.6, 30, "كيس صغير", "small bag", "snacks"),
    ("فشار", "Popcorn", 387, 12.9, 77.8, 4.5, 25, "3 أكواب", "3 cups", "snacks"),
    ("رقائق الأرز", "Rice cakes", 387, 8, 81, 2.8, 9, "قطعة", "cake", "snacks"),
    ("شوكولاتة بالحليب", "Milk chocolate", 535, 7.7, 59.4, 29.7, 40, "لوح صغير", "small bar", "snacks"),
    ("شوكولاتة داكنة 70%", "Dark chocolate 70%", 598, 7.8, 45.9, 42.6, 20, "مربعين", "2 squares", "snacks"),
    ("بسكويت شاي", "Tea biscuits", 440, 7, 73, 13, 20, "3 حبات", "3 biscuits", "snacks"),
    ("كيك إسفنجي", "Sponge cake", 297, 7, 58, 4, 60, "قطعة", "slice", "snacks"),
    ("كنافة", "Kunafa", 340, 6, 38, 18, 150, "قطعة", "piece", "snacks"),
    ("بقلاوة", "Baklava", 430, 7, 45, 25, 30, "قطعة", "piece", "snacks"),
    ("معمول تمر", "Date maamoul", 420, 5, 62, 17, 35, "حبة", "piece", "snacks"),
    ("بسبوسة", "Basbousa", 360, 5, 55, 13, 80, "قطعة", "piece", "snacks"),
    ("لقيمات", "Luqaimat", 330, 4.5, 48, 13.5, 100, "5 حبات", "5 pieces", "snacks"),
    ("أم علي", "Om Ali", 230, 6, 27, 11, 200, "صحن صغير", "small bowl", "snacks"),
    ("مهلبية", "Muhallebi", 120, 3.5, 19, 3.3, 150, "كاسة", "cup", "snacks"),
    ("آيس كريم فانيلا", "Vanilla ice cream", 207, 3.5, 23.6, 11, 100, "كرتين", "2 scoops", "snacks"),
    ("راحة الحلقوم", "Turkish delight", 360, 0.2, 90, 0.2, 20, "حبتين", "2 pieces", "snacks"),
    ("بروتين بار", "Protein bar", 360, 30, 38, 10, 60, "قطعة", "bar", "snacks"),
    # ---------------------------------------------------------------- drinks
    ("قهوة عربية", "Arabic coffee", 2, 0.1, 0.3, 0, 60, "فنجانين", "2 cups", "drinks"),
    ("قهوة أمريكانو", "Americano", 1, 0.1, 0, 0, 240, "كوب", "cup", "drinks"),
    ("لاتيه بالحليب", "Latte", 54, 3.4, 4.9, 2.2, 350, "كوب وسط", "medium cup", "drinks"),
    ("كابتشينو", "Cappuccino", 46, 2.6, 3.9, 2.3, 240, "كوب", "cup", "drinks"),
    ("شاي بدون سكر", "Tea, no sugar", 1, 0, 0.2, 0, 200, "كاسة", "glass", "drinks"),
    ("شاي بسكر", "Tea with sugar", 16, 0, 4, 0, 200, "كاسة", "glass", "drinks"),
    ("عصير برتقال طبيعي", "Fresh orange juice", 45, 0.7, 10.4, 0.2, 250, "كوب", "glass", "drinks"),
    ("عصير تفاح", "Apple juice", 46, 0.1, 11.3, 0.1, 250, "كوب", "glass", "drinks"),
    ("عصير مانجو", "Mango juice", 54, 0.2, 13, 0.1, 250, "كوب", "glass", "drinks"),
    ("مشروب غازي", "Cola", 42, 0, 10.6, 0, 330, "علبة", "can", "drinks"),
    ("مشروب غازي دايت", "Diet cola", 0.4, 0.1, 0, 0, 330, "علبة", "can", "drinks"),
    ("مشروب طاقة", "Energy drink", 45, 0, 11, 0, 250, "علبة", "can", "drinks"),
    ("لبن عيران", "Ayran", 37, 1.7, 2.6, 2, 250, "كوب", "glass", "drinks"),
    ("لبن رائب (شنينة)", "Laban (buttermilk)", 40, 3.3, 4.8, 0.9, 250, "كوب", "glass", "drinks"),
    ("حليب صويا", "Soy milk", 33, 2.9, 1.7, 1.6, 240, "كوب", "cup", "drinks"),
    ("حليب لوز بدون سكر", "Almond milk, unsweetened", 15, 0.6, 0.3, 1.2, 240, "كوب", "cup", "drinks"),
    ("سموذي موز وحليب", "Banana milk smoothie", 70, 2.8, 12, 1.5, 300, "كوب", "glass", "drinks"),
    ("كركديه بسكر", "Hibiscus tea with sugar", 30, 0, 7.5, 0, 250, "كوب", "glass", "drinks"),
    ("سحلب", "Sahlab", 100, 3, 16, 2.8, 250, "كوب", "cup", "drinks"),
    # ---------------------------------------------------------------- supplements
    ("بروتين كازين", "Casein protein", 370, 80, 8, 2, 30, "سكوب", "scoop", "supplements"),
    ("بروتين نباتي", "Plant protein powder", 380, 75, 8, 6, 30, "سكوب", "scoop", "supplements"),
    ("مكمل زيادة الوزن (جينر)", "Mass gainer", 380, 15, 75, 3, 100, "سكوبين", "2 scoops", "supplements"),
]

# Names the first version used, so existing rows get their new name instead of a duplicate.
RENAMED = {
    "Chicken kabsa (approx.)": "Chicken kabsa",
    "Chicken shawarma wrap (approx.)": "Chicken shawarma wrap",
}


def seed_foods(session: Session) -> None:
    """Add missing built-in foods and keep names and categories of existing ones current."""
    existing = {f.name_en: f for f in session.exec(select(Food).where(Food.owner_id == None))}  # noqa: E711
    for old, new in RENAMED.items():
        if old in existing and new not in existing:
            existing[new] = existing.pop(old)
    changed = False
    for ar, en, kcal, p, c, f, sg, s_ar, s_en, category in FOODS:
        food = existing.get(en)
        if food is None:
            session.add(
                Food(
                    name_ar=ar, name_en=en, calories=kcal, protein=p, carbs=c, fat=f,
                    serving_g=sg, serving_ar=s_ar, serving_en=s_en, category=category,
                )
            )  # fmt: skip
            changed = True
        elif (food.name_ar, food.name_en, food.category) != (ar, en, category):
            food.name_ar, food.name_en, food.category = ar, en, category
            session.add(food)
            changed = True
    if changed:
        session.commit()
