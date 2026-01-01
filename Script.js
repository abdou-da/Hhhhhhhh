function calculateCalories() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;
    let age = document.getElementById("age").value;
    let activity = document.getElementById("activity").value;

    if (weight === "" || height === "" || age === "") {
        document.getElementById("result").innerHTML =
            "⚠️ يرجى إدخال جميع البيانات";
        return;
    }

    // معادلة Mifflin-St Jeor (للذكور)
    let bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    let calories = Math.round(bmr * activity);

    document.getElementById("result").innerHTML =
        "🔥 السعرات الحرارية اليومية المناسبة لك:<br>" +
        calories + " سعرة حرارية";
}