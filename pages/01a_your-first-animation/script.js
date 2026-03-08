gsap.to('.card', {
  opacity: 1,
  scale: 1,
  duration: 5,
  onComplete: () => {
    gsap.to('.card', {
      y: -20,
      repeat: -1,
      yoyo: true,
      duration: 0.5,
    });
  },
});

gsap.to('.card', {
  boxShadow: '0px 0px 50px rgba(159, 250, 85, 0.623)',
  yoyo: true,
  repeat: -1,
  duration: 1,
})



gsap.to('.cardtwo', {
  opacity: 1,
  scale: 1,
  duration: .5,
});
