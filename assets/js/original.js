'use strict';

const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelectorAll("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const overlay = document.querySelector("[data-overlay]");
const languageButtons = document.querySelector(".change-language");

for (let i = 0; i < navToggler.length; i++) {
  navToggler[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
    languageButtons.classList.toggle("active");
  });
}

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navbar.classList.remove("active");
    overlay.classList.remove("active");
    languageButtons.classList.remove("active");
  });
}

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});

function changeLanguage(language) {
  axios.get(`./assets/lang/${language}.json`)
    .then(response => {
      const texts = response.data;
      
      document.querySelectorAll('.nav-home_').forEach(el => el.innerText = texts.home);
      document.querySelectorAll('.nav-about_').forEach(el => el.innerText = texts.about);
      document.querySelectorAll('.nav-service_').forEach(el => el.innerText = texts.service);
      document.querySelectorAll('.nav-blog_').forEach(el => el.innerText = texts.blog);
      document.querySelectorAll('.nav-contact_').forEach(el => el.innerText = texts.contact);

      document.querySelectorAll('.hero-title_').forEach(el => el.innerText = texts.hero_title);
      document.querySelectorAll('.hero-title_2_').forEach(el => el.innerText = texts.hero_title_2);
      document.querySelectorAll('.hero-text_').forEach(el => el.innerText = texts.hero_text);
      document.querySelectorAll('.view-services_').forEach(el => el.innerText = texts.view_services);

      document.querySelectorAll('.about-title_').forEach(el => el.innerText = texts.about_title);
      document.querySelectorAll('.about-text_').forEach(el => el.innerText = texts.about_text);
      document.querySelectorAll('.a-info_1_').forEach(el => el.innerText = texts.a_info_1);
      document.querySelectorAll('.a-info_2_').forEach(el => el.innerText = texts.a_info_2);
      document.querySelectorAll('.a-info_3_').forEach(el => el.innerText = texts.a_info_3);
      document.querySelectorAll('.a-info_4_').forEach(el => el.innerText = texts.a_info_4);
      document.querySelectorAll('.a-info_5_').forEach(el => el.innerText = texts.a_info_5);
      document.querySelectorAll('.a-info_6_').forEach(el => el.innerText = texts.a_info_6);
      document.querySelectorAll('.learn-more_').forEach(el => el.innerText = texts.learn_more);

      document.querySelectorAll('.progress-text-transportations_').forEach(el => el.innerText = texts.progress_text_transportations);
      document.querySelectorAll('.progress-text-states_').forEach(el => el.innerText = texts.progress_text_states);
      document.querySelectorAll('.progress-text-years_').forEach(el => el.innerText = texts.progress_text_years);
      document.querySelectorAll('.progress-text-employees_').forEach(el => el.innerText = texts.progress_text_employees);  

      document.querySelectorAll('.partners-title_').forEach(el => el.innerText = texts.partners_title);
      document.querySelectorAll('.partners-text_').forEach(el => el.innerText = texts.partners_text);

      document.querySelectorAll('.services-title_').forEach(el => el.innerText = texts.services_title);
      document.querySelectorAll('.services-text_').forEach(el => el.innerText = texts.services_text);
      document.querySelectorAll('.services-description_').forEach(el => el.innerText = texts.services_description);
      document.querySelectorAll('.transeuro-connect_').forEach(el => el.innerText = texts.transeuro_connect);
      document.querySelectorAll('.transeuro-connect-text_').forEach(el => el.innerText = texts.transeuro_connect_text);
      document.querySelectorAll('.transexpress-connect_').forEach(el => el.innerText = texts.transexpress_connect);
      document.querySelectorAll('.transexpress-connect-text_').forEach(el => el.innerText = texts.transexpress_connect_text);
      document.querySelectorAll('.transdirect-connect_').forEach(el => el.innerText = texts.transdirect_connect);
      document.querySelectorAll('.transdirect-connect-text_').forEach(el => el.innerText = texts.transdirect_connect_text);
      document.querySelectorAll('.select-option_').forEach(el => el.innerText = texts.select_option);

      document.querySelectorAll('.contact-title_').forEach(el => el.innerText = texts.contact_title);
      document.querySelectorAll('.contact-us_').forEach(el => el.innerText = texts.contact_us);
      document.querySelectorAll('.contact-us-description_').forEach(el => el.innerText = texts.contact_us_description);
      document.querySelectorAll('.email_').forEach(el => el.innerText = texts.email);
      document.querySelectorAll('.phone_').forEach(el => el.innerText = texts.phone);
      document.querySelectorAll('.whatsapp_').forEach(el => el.innerText = texts.whatsapp);

      document.querySelectorAll('.form-title_').forEach(el => el.innerText = texts.form_title);
      document.querySelectorAll('.name_').forEach(el => el.innerText = texts.name);
      document.querySelectorAll('.message_').forEach(el => el.innerText = texts.message);
      document.querySelectorAll('.send_').forEach(el => el.innerText = texts.send);
      
      document.querySelectorAll('.community_').forEach(el => el.innerText = texts.community);
      document.querySelectorAll('.privacy-policy_').forEach(el => el.innerText = texts.privacy_policy);
      document.querySelectorAll('.description-footer_').forEach(el => el.innerText = texts.description_footer);
      document.querySelectorAll('.temrs-and-conditions_').forEach(el => el.innerText = texts.temrs_and_conditions);

      document.querySelectorAll('.request_an_offer_').forEach(el => el.innerText = texts.request_an_offer);
      document.querySelectorAll('.name_surname_').forEach(el => el.innerText = texts.name_surname);
      document.querySelectorAll('.number_').forEach(el => el.innerText = texts.number);
      document.querySelectorAll('.pickup_address_').forEach(el => el.innerText = texts.pickup_address);
      document.querySelectorAll('.delivery_address_').forEach(el => el.innerText = texts.delivery_address);

      localStorage.setItem('language', language);
    })
    .catch(error => {
      console.error("Error loading language file:", error);
    });
}

document.addEventListener("DOMContentLoaded", function() {
  const savedLanguage = localStorage.getItem('language');
  if (savedLanguage) {
    changeLanguage(savedLanguage);
  } else {
    changeLanguage('en');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(position) {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        getCountryFromCoords(latitude, longitude).then(userCountry => {
          if (userCountry === 'DE') {
            changeLanguage('de');
          } else if (userCountry === 'RO') {
            changeLanguage('ro');
          } else {
            changeLanguage('en');
          }
        }).catch(error => {
          console.error('Error getting user country:', error);
          changeLanguage('en');
        });
      }, function(error) {
        console.error('Geolocation error:', error);
        changeLanguage('en');
      });
    } else {
      console.error('Geolocation is not supported by this browser.');
      changeLanguage('en');
    }
  }
});

async function getCountryFromCoords(latitude, longitude) {
  const apiUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    return data.countryCode;
  } catch (error) {
    console.error('Error fetching geolocation data:', error);
    return 'EN'; // fallback country code in case of an error
  }
}


function getCurrentPosition(options = {}) {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });
}


function goToPage(route) {
  window.location.href = route;
}

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll('.progress-number');
  const duration = 10000;

  const updateCount = (counter) => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / (duration / 10);

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(() => updateCount(counter), 10);
    } else {
      counter.innerText = target;
    }
  };

  counters.forEach(counter => {
    counter.innerText = '0';
    updateCount(counter);
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const serviceButtons = document.querySelectorAll('.card-btn');
  const modal = document.getElementById('modalForm');
  const closeBtn = document.querySelector('.close');
  const typeSwitch = document.getElementById('typeSwitch');
  const idField = document.getElementById('idField');
  const serviceForm = document.getElementById('serviceForm');
  const toast = document.getElementById('toast');
  let serviceType = '';

  serviceButtons.forEach(button => {
    button.addEventListener('click', function(event) {
      event.preventDefault();
      serviceType = button.closest('.feature-card').querySelector('.card-title').textContent;
      modal.style.display = 'block';
    });
  });

  closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
  });

  window.addEventListener('click', function(event) {
    if (event.target == modal) {
      modal.style.display = 'none';
    }
  });

  typeSwitch.addEventListener('change', function() {
    if (this.checked) {
      idField.style.display = 'block';
    } else {
      idField.style.display = 'none';
    }
  });

  serviceForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(serviceForm);
    const data = { serviceType };
    formData.forEach((value, key) => {
      data[key] = value;
    });

    axios.post(serviceForm.action, data)
      .then(response => {
        showToast(`Email sent successfully for ${serviceType}!`);
        modal.style.display = 'none';
        serviceForm.reset();
        idField.style.display = 'none';
      })
      .catch(error => {
        showToast(`Error sending email for ${serviceType}. Please try again.`);
        console.error('Error sending email:', error);
      });
  });

  document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    axios.post(event.target.action, data)
      .then(response => {
        showToast('Email sent successfully!');
        event.target.reset();
      })
      .catch(error => {
        showToast('Error sending email. Please try again.');
        console.error('Error sending email:', error);
      });
  });

  function showToast(message) {
    toast.textContent = message;
    toast.className = "toast show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
  }
});

document.addEventListener('DOMContentLoaded', function() {
  const typeSwitch = document.getElementById('typeSwitch');
  const sliderLabel = document.querySelector('.slider-label');

  typeSwitch.addEventListener('change', function() {
    if (typeSwitch.checked) {
      if (localStorage.getItem('language') === 'ro') {
        sliderLabel.textContent = 'Firmă';
      } else if (localStorage.getItem('language') === 'de') {
        sliderLabel.textContent = 'Firma';
      } else {
        sliderLabel.textContent = 'Company';
      }
    } else {
      if (localStorage.getItem('language') === 'ro') {
        sliderLabel.textContent = 'Persoană Fizică';
      } else if (localStorage.getItem('language') === 'de') {
        sliderLabel.textContent = 'Fizic';
      } else {
        sliderLabel.textContent = 'Individual';
      }
    }
  });
});


document.addEventListener('DOMContentLoaded', function() {
  const heroSection = document.getElementById('home');
  const overlay = document.querySelector('.overlay');
  const images = [
    './assets/images/hero-banner_1.png',
    './assets/images/hero-banner_2.png',
    './assets/images/hero-banner_3.png'
  ];
  let currentIndex = 0;

  function changeBackground() {
    overlay.classList.add('fade');
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % images.length;
      heroSection.style.backgroundImage = `url(${images[currentIndex]})`;
      overlay.classList.remove('fade');
    }, 1000); // Match this timeout with the CSS transition duration
  }

  setInterval(changeBackground, 3000); // Adjust this interval to the desired change frequency
});

document.onkeydown = (e) => {
  if (e.key == 123) {
      e.preventDefault();
  }
  if (e.ctrlKey && e.shiftKey && e.key == 'I') {
      e.preventDefault();
  }
  if (e.ctrlKey && e.shiftKey && e.key == 'C') {
      e.preventDefault();
  }
  if (e.ctrlKey && e.shiftKey && e.key == 'J') {
      e.preventDefault();
  }
  if (e.ctrlKey && e.key == 'U') {
      e.preventDefault();
  }
};

document.addEventListener("DOMContentLoaded", function() {
  const languageSwitchBtn = document.querySelector('.language-switch-btn');
  const languageMenu = document.querySelector('.language-menu');

  languageSwitchBtn.addEventListener('click', function(event) {
    event.stopPropagation();
    languageMenu.classList.toggle('active');
  });

  document.addEventListener('click', function(event) {
    if (!languageSwitchBtn.contains(event.target) && !languageMenu.contains(event.target)) {
      languageMenu.classList.remove('active');
    }
  });

  languageSwitchBtn.classList.add('active');

  languageMenu.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', function() {
      languageMenu.classList.remove('active');
    });
  });

  languageSwitchBtn.classList.add('active');

});