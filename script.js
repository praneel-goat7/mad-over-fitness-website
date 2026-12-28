
const equipment = [
  {
    category: "CARDIO MACHINES",
    items: [
      ["Treadmill", "Walking, jogging, or running on a moving belt."],
      ["Exercise bike", "Upright, spin, or recumbent cycling."],
      ["Elliptical trainer / cross-trainer", "Smooth, joint-friendly movement for cardio."],
      ["Rowing machine", "Simulates rowing and works the back, legs, and core."],
      ["Stair climber / stepper", "Climbing motion targeting the legs and glutes."]
    ]
  },
  {
    category: "FREE WEIGHTS & RACKS",
    items: [
      ["Dumbbells", "Single-arm or paired weights for presses, curls, and rows."],
      ["Barbells & weight plates", "For squats, deadlifts, and presses, including specialty bars."],
      ["Kettlebells", "Useful for swings, goblet squats, and carries."],
      ["Squat rack / power cage", "Supports barbell exercises with safety arms."],
      ["Weight benches", "Flat, incline, decline, and adjustable benches."]
    ]
  },
  {
    category: "STRENGTH & CABLE MACHINES",
    items: [
      ["Cable machine / cable crossover / functional trainer", "Adjustable pulleys for flies, pushdowns, face pulls, and rows."],
      ["Lat pulldown machine", "Vertical pulling exercise for the lats and upper back."],
      ["Seated cable row machine", "Horizontal pulling exercise for the back and biceps."],
      ["Chest press & pec deck / chest fly machine", "Guided chest pressing and fly movements."],
      ["Shoulder press machine", "Overhead pressing for shoulders and triceps."],
      ["Leg press machine", "Works the quads, glutes, and hamstrings."],
      ["Leg extension & leg curl machines", "Exercises for the front and back of the thighs."],
      ["Smith machine", "Guided barbell movement on fixed rails."],
      ["Assisted pull-up / dip machine", "Provides support for pull-ups and dips."]
    ]
  },
  {
    category: "BODYWEIGHT, FUNCTIONAL & RECOVERY GEAR",
    items: [
      ["Pull-up bar & dip station / power tower", "For bodyweight upper-body and core exercises."],
      ["Back extension / Roman chair", "For back, glute, and hamstring exercises."],
      ["Preacher curl bench", "Angled pad for focused biceps exercises."]
    ]
  }
];

const benefits = [
  ["Improved Fitness", "Regular exercise can improve overall physical fitness and stamina."],
  ["Stronger Muscles", "Strength training helps develop and maintain muscle strength."],
  ["Heart Health", "Cardio exercise supports cardiovascular health."],
  ["Stronger Bones", "Weight-bearing and resistance exercises support bone health."],
  ["Better Flexibility", "Suitable mobility exercises help improve movement and flexibility."],
  ["Improved Posture", "Strengthening exercises can support better posture."],
  ["Mental Well-being", "Physical activity can help manage stress and improve mood."],
  ["Better Sleep", "Regular physical activity can support healthy sleep."],
  ["Confidence & Discipline", "Consistent exercise can build confidence and healthy habits."]
];

const branchInformation = {
  Kalimpong: {
    founded: "Established in March 2021",
    about: "Mad Over Fitness, Kalimpong, is the first-ever branch of Mad Over Fitness. Established in March 2021, it is where the journey of Mad Over Fitness began.",
    address: " Shahid Dal Bahadur Giri Rd, Chotta Bhalukhop, Kalimpong, West Bengal 734301 (noted as opposite Kanchan Cinema Hall in local listings)",
    phone: "95359 01237",
    instagram: "madoverfitnessgym_kalimpong"
  },

  Siliguri: {
    founded: "Established in late January 2026",
    about: "Mad Over Fitness, Siliguri, was established in late January 2026 as part of the continued growth of Mad Over Fitness.",
    address: "Naya Busty, Salbari Chhat Pratham Khanda, Udaysing, West Bengal 734002 (listed above the Yamaha & TVS Showroom area)",
    phone: "95359 01237",
    instagram: "madoverfitnessgym_salbari"
  },

  Sikkim: {
    founded: "Established on 31 March 2024",
    about: "Mad Over Fitness, Sikkim, was established on 31 March 2024 as another branch in the Mad Over Fitness journey.",
    address: "Sesa Golai, Vishal Gaon, Gangtok – 737101, Sikkim (listings vary between the 5th floor and 6th floor of the Smart Bazar / Reliance Mart building).",
    phone: "95359 01237",
    instagram: "madoverfitnessgym_gangtok"
  }
};

/* ==================================
   PHOTO GALLERY
   PASTE YOUR IMAGE LINKS BELOW
================================== */

const branchGallery = {
  Kalimpong: [
   "https://content.jdmagicbox.com/comp/kalimpong/x9/9999p3552.3552.220319220135.b5x9/catalogue/mad-over-fitness-gym-kalimpong-kalimpong-gyms-e5s5ewwsn7.jpg",
    "https://content.jdmagicbox.com/comp/kalimpong/x9/9999p3552.3552.220319220135.b5x9/catalogue/mad-over-fitness-gym-kalimpong-kalimpong-ho-kalimpong-gyms-4u7tmjh9rm-250.jpg",
    "https://content.jdmagicbox.com/comp/kalimpong/x9/9999p3552.3552.220319220135.b5x9/catalogue/mad-over-fitness-gym-kalimpong-kalimpong-ho-kalimpong-gyms-s4bzuh0xg1.jpg?imwidth=463.3333333333333",
    "https://content.jdmagicbox.com/comp/kalimpong/x9/9999p3552.3552.220319220135.b5x9/catalogue/mad-over-fitness-gym-kalimpong-kalimpong-ho-kalimpong-gyms-0yto93fjbl.jpg?imwidth=463.3333333333333", 
    "https://content.jdmagicbox.com/v2/comp/kalimpong/x9/9999p3552.3552.220319220135.b5x9/catalogue/mad-over-fitness-gym-kalimpong-kalimpong-gyms-ctu6hpjicx.jpg?imwidth=463.3333333333333",
    "https://content.jdmagicbox.com/comp/kalimpong/x9/9999p3552.3552.220319220135.b5x9/catalogue/mad-over-fitness-gym-kalimpong-kalimpong-gyms-319ht7m1ip.jpg?imwidth=463.3333333333333"
  ],

  Siliguri: [
    // "PASTE_SILIGURI_PHOTO_LINK_HERE"
  ],

  Sikkim: [
    // "PASTE_SIKKIM_PHOTO_LINK_HERE"
  ]
};

/* ==================================
   TRAINERS
   Add trainer name, role and photo link
================================== */

const branchTrainers = {
  Kalimpong: [
    // { name: "Trainer Name", role: "Fitness Trainer", photo: "PASTE_PHOTO_LINK_HERE" }
  ],

  Siliguri: [
    // { name: "Trainer Name", role: "Fitness Trainer", photo: "PASTE_PHOTO_LINK_HERE" }
  ],

  Sikkim: [
    // { name: "Trainer Name", role: "Fitness Trainer", photo: "PASTE_PHOTO_LINK_HERE" }
  ]
};

/* ==================================
   OPEN BRANCH PAGE
================================== */

function openBranch(branchName) {
  const branch = branchInformation[branchName];

  if (!branch) return;

  document.getElementById("branch-title").textContent =
    "MAD OVER FITNESS " + branchName.toUpperCase();

  document.getElementById("branch-founded").textContent =
    branch.founded;

  document.getElementById("branch-about").textContent =
    branch.about;

  // BENEFITS
  document.getElementById("branch-benefits").innerHTML =
    benefits.map(item => `
      <div class="benefit-card">
        <h3>${item[0]}</h3>
        <p>${item[1]}</p>
      </div>
    `).join("");

  // EQUIPMENT
  document.getElementById("branch-equipment").innerHTML =
    equipment.map(group => `
      <div class="equipment-card">
        <h3>${group.category}</h3>
        <ul>
          ${group.items.map(item => `
            <li><strong>${item[0]}</strong> – ${item[1]}</li>
          `).join("")}
        </ul>
      </div>
    `).join("");

  // PHOTO GALLERY
  const photos = branchGallery[branchName] || [];

  document.getElementById("branch-gallery").innerHTML =
    photos.filter(link => link && link.startsWith("http")).map(link => `
      <img src="${link}" alt="${branchName} gym photo" loading="lazy">
    `).join("") ||
    "<p>Gym photographs coming soon.</p>";

  // TRAINERS
  const trainers = branchTrainers[branchName] || [];

  document.getElementById("branch-trainers").innerHTML =
    trainers.filter(t => t.name && t.photo && t.photo.startsWith("http"))
      .map(t => `
        <div class="trainer-card">
          <img src="${t.photo}" alt="${t.name}" loading="lazy">
          <h3>${t.name}</h3>
          <p>${t.role || "Fitness Trainer"}</p>
        </div>
      `).join("") ||
    "<p>Trainer profiles coming soon.</p>";

  // LOCATION & CONTACT
  document.getElementById("branch-contact").innerHTML = `
    <p><strong>Address:</strong> ${branch.address}</p>
    <p><strong>Phone:</strong> ${branch.phone}</p>
    <p><strong>Instagram:</strong> ${branch.instagram}</p>
  `;

  document.getElementById("branch-page").classList.add("active");
  document.body.style.overflow = "hidden";
}

/* ==================================
   CLOSE BRANCH PAGE
================================== */

function closeBranch() {
  document.getElementById("branch-page").classList.remove("active");
  document.body.style.overflow = "auto";
}
