<script>
  const slides = document.querySelectorAll('header.slideshow .slide');
  const dots = document.querySelectorAll('header.slideshow .dot');
  let currentIndex = 0;
  const slideInterval = 5000; // 5 seconds

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
      dots[i].classList.toggle('active', i === index);
    });
    currentIndex = index;
  }

  // Auto slide every 5 seconds
  let autoSlide = setInterval(() => {
    let nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
  }, slideInterval);

  // Dot click event
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(autoSlide);
      showSlide(parseInt(dot.dataset.slide));
      // Restart auto sliding
      autoSlide = setInterval(() => {
        let nextIndex = (currentIndex + 1) % slides.length;
        showSlide(nextIndex);
      }, slideInterval);
    });
  });
</script>
