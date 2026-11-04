"use strict";

// =============================
// 1. اطلاعات نمونه آگهی‌ها
// =============================

const jobs = [
  {
    id: 1,
    title: "توسعه‌دهنده فرانت‌اند",
    company: "فناوران داده آریا",
    city: "تهران",
    type: "تمام وقت",
    experience: "کمتر از ۳ سال",
    salary: 40000000,
    salaryText: "۳۰ تا ۴۰ میلیون تومان",
    category: "برنامه نویس",
    date: 1,
  },
  {
    id: 2,
    title: "طراح رابط کاربری UI/UX",
    company: "استودیو طراحی آبی",
    city: "دورکاری",
    type: "پروژه‌ای",
    experience: "۳ تا ۵ سال",
    salary: 45000000,
    salaryText: "توافقی",
    category: "طراح",
    date: 2,
  },
  {
    id: 3,
    title: "کارشناس دیجیتال مارکتینگ",
    company: "رشد هوشمند",
    city: "اصفهان",
    type: "تمام وقت",
    experience: "کمتر از ۳ سال",
    salary: 28000000,
    salaryText: "۲۵ تا ۳۰ میلیون تومان",
    category: "بازاریابی",
    date: 3,
  },
  {
    id: 4,
    title: "برنامه‌نویس بک‌اند",
    company: "پردازش نوین",
    city: "تهران",
    type: "تمام وقت",
    experience: "بیش از ۵ سال",
    salary: 60000000,
    salaryText: "۵۰ تا ۶۵ میلیون تومان",
    category: "برنامه نویس",
    date: 4,
  },
  {
    id: 5,
    title: "کارآموز طراحی وب",
    company: "تیم وب‌ساز",
    city: "مشهد",
    type: "کارآموزی",
    experience: "بدون سابقه",
    salary: 12000000,
    salaryText: "حقوق توافقی",
    category: "طراح",
    date: 5,
  },
  {
    id: 6,
    title: "حسابدار ارشد",
    company: "گروه بازرگانی پارس",
    city: "تهران",
    type: "تمام وقت",
    experience: "۳ تا ۵ سال",
    salary: 30000000,
    salaryText: "۲۵ تا ۳۵ میلیون تومان",
    category: "حسابدار",
    date: 6,
  },
  {
    id: 7,
    title: "کارشناس فروش",
    company: "توسعه تجارت ایرانیان",
    city: "اصفهان",
    type: "پاره وقت",
    experience: "کمتر از ۳ سال",
    salary: 22000000,
    salaryText: "حقوق + پورسانت",
    category: "بازاریابی",
    date: 7,
  },
  {
    id: 8,
    title: "توسعه‌دهنده جاوااسکریپت",
    company: "راهکارهای دیجیتال",
    city: "دورکاری",
    type: "تمام وقت",
    experience: "۳ تا ۵ سال",
    salary: 50000000,
    salaryText: "۴۰ تا ۵۵ میلیون تومان",
    category: "برنامه نویس",
    date: 8,
  },
];

// =============================
// 2. انتخاب عناصر HTML
// =============================

const jobList = document.getElementById("jobList");
const searchForm = document.getElementById("searchForm");
const keywordInput = document.getElementById("keyword");
const citySelect = document.getElementById("city");
const resultCount = document.getElementById("resultCount");
const sortBy = document.getElementById("sortBy");
const resetButton = document.getElementById("resetFilters");

// =============================
// 3. خواندن آگهی‌های ذخیره‌شده
// =============================

let savedJobs = new Set();

try {
  const stored = JSON.parse(localStorage.getItem("karinoSavedJobs") || "[]");

  if (Array.isArray(stored)) {
    savedJobs = new Set(
      stored.filter(
        (id) => Number.isInteger(id) && jobs.some((job) => job.id === id),
      ),
    );
  }
} catch {
  savedJobs = new Set();
}

// =============================
// 4. نمایش کارت‌های شغلی
// =============================

function renderJobs(list) {
  resultCount.textContent = `${list.length.toLocaleString("fa-IR")} فرصت شغلی`;

  if (list.length === 0) {
    jobList.innerHTML = `
      <div class="empty-state">
        <h3>آگهی‌ای پیدا نشد!</h3>
        <p>کلمات جستجو یا فیلترها را تغییر دهید.</p>
      </div>
    `;
    return;
  }

  jobList.innerHTML = list
    .map(
      (job) => `
    <article class="job-card">
      <div class="job-main">
        <h3 class="job-title">
          <button type="button" data-detail="${job.id}">
            ${job.title}
          </button>
        </h3>

        <div class="company-name">${job.company}</div>

        <div class="job-details">
          <span>📍 ${job.city}</span>
          <span>◷ ${job.type}</span>
          <span>✦ ${job.experience}</span>
        </div>

        <span class="job-tag">${job.type}</span>

        ${
          job.city === "دورکاری"
            ? '<span class="job-tag remote">دورکاری</span>'
            : ""
        }
      </div>

      <div class="job-side">
        <button
          type="button"
          class="save-btn ${savedJobs.has(job.id) ? "saved" : ""}"
          data-save="${job.id}"
          aria-pressed="${savedJobs.has(job.id)}"
        >
          ${savedJobs.has(job.id) ? "♥ ذخیره شده" : "♡ ذخیره"}
        </button>

        <span class="salary">${job.salaryText}</span>

        <span class="job-date">
          ${job.date === 1 ? "جدیدترین آگهی" : `${job.date} روز پیش`}
        </span>
      </div>
    </article>
  `,
    )
    .join("");
}

// =============================
// 5. خواندن فیلترهای انتخاب‌شده
// =============================

function checkedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(
    (input) => input.value,
  );
}

// یکسان‌سازی چند شکل رایج حروف فارسی و عربی
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .trim();
}

// =============================
// 6. جستجو و فیلتر واقعی
// =============================

function updateJobs() {
  const keyword = normalize(keywordInput.value);
  const city = citySelect.value;

  const types = checkedValues("type");
  const locations = checkedValues("location");
  const experiences = checkedValues("experience");

  let filtered = jobs.filter((job) => {
    const searchable = normalize(
      [
        job.title,
        job.company,
        job.city,
        job.category,
        job.type,
        job.experience,
      ].join(" "),
    );

    return (
      searchable.includes(keyword) &&
      (!city || job.city === city) &&
      (!types.length || types.includes(job.type)) &&
      (!locations.length || locations.includes(job.city)) &&
      (!experiences.length || experiences.includes(job.experience))
    );
  });

  // مرتب‌سازی نتایج
  if (sortBy.value === "salary") {
    filtered.sort((a, b) => b.salary - a.salary);
  } else {
    filtered.sort((a, b) => a.date - b.date);
  }

  renderJobs(filtered);
}

// =============================
// 7. رویدادهای فرم و فیلترها
// =============================

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateJobs();
});

keywordInput.addEventListener("input", updateJobs);
citySelect.addEventListener("change", updateJobs);
sortBy.addEventListener("change", updateJobs);

document
  .querySelectorAll('.filter-group input[type="checkbox"]')
  .forEach((input) => {
    input.addEventListener("change", updateJobs);
  });

// جستجو از طریق دسته‌بندی و کلمات محبوب
document.querySelectorAll("[data-search]").forEach((link) => {
  link.addEventListener("click", () => {
    keywordInput.value = link.dataset.search;
    updateJobs();
  });
});

// =============================
// 8. ذخیره و نمایش جزئیات آگهی
// =============================

jobList.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  const detailButton = event.target.closest("[data-detail]");

  if (saveButton) {
    const id = Number(saveButton.dataset.save);

    if (savedJobs.has(id)) {
      savedJobs.delete(id);
    } else {
      savedJobs.add(id);
    }

    try {
      localStorage.setItem("karinoSavedJobs", JSON.stringify([...savedJobs]));
    } catch {
      // اگر ذخیره‌سازی مرورگر غیرفعال باشد،
      // وضعیت علاقه‌مندی در همین صفحه تغییر می‌کند.
    }

    updateJobs();
  }

  if (detailButton) {
    const id = Number(detailButton.dataset.detail);
    const job = jobs.find((item) => item.id === id);

    if (job) {
      alert(
        `عنوان شغل: ${job.title}\n` +
          `شرکت: ${job.company}\n` +
          `شهر: ${job.city}\n` +
          `نوع همکاری: ${job.type}\n` +
          `سابقه: ${job.experience}\n` +
          `حقوق: ${job.salaryText}`,
      );
    }
  }
});

// =============================
// 9. پاک کردن تمام فیلترها
// =============================

resetButton.addEventListener("click", () => {
  keywordInput.value = "";
  citySelect.value = "";
  sortBy.value = "newest";

  document
    .querySelectorAll('.filter-group input[type="checkbox"]')
    .forEach((input) => {
      input.checked = false;
    });

  updateJobs();
});

// =============================
// 10. نمایش اولیه آگهی‌ها
// =============================

updateJobs();
