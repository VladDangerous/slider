const slidersMenu = [
    {
      id: 'admiral',
      image: './Admiral.png', 
      city: 'Rostov-on-Don<br>LCD admiral',
      area: '81 m2',
      'repair-time': '3.5 months',
      'repair-cost': 'Upon request',
      isActive: true
    },
    {
      id: 'thieves',
      image: './Sochi.png',
      city: 'Sochi<br>LCD thieves',
      area: '105 m2',
      'repair-time': '4 months',
      'repair-cost': 'Upon request',
      isActive: false
    },
    {
      id: 'patriotic',
      image: './Patriotic.png',
      city: 'Rostov-on-Don<br>LCD patriotic',
      area: '93 m2',
      'repair-time': '3 months',
      'repair-cost': 'Upon request',
      isActive: false
    }];

  let selectedId = slidersMenu.find(item => item.isActive)?.id || slidersMenu[0].id;
 
  const integrateData = (sliderData) => {
    const imageWindow = document.querySelector('.main-image-window');
    imageWindow.innerHTML = `<img src="${sliderData.image}" alt="Project image" style="width:100%; height:100%; object-fit: cover;">`;


    document.querySelectorAll('.detail').forEach(block =>{
        const field = block.dataset.field;
        const valueEl = block.querySelector('.detail__value');
        valueEl.innerHTML = sliderData[field] || '-';
    });

    document.querySelectorAll('.city-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.city === sliderData.id);
    });

    const dots = document.querySelectorAll('.dot');
    const currentIndex = slidersMenu.findIndex(item => item.id === sliderData.id);
    dots.forEach((dot,index) => {
      if(index === currentIndex){
        dot.innerHTML =`<svg width="10" height="11" viewBox="0 0 10 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.0583496" y="0.45636" width="9.56667" height="9.56667" rx="4.78333" fill="white"/>
        </svg>`;
      } else {
        dot.innerHTML=`<svg width="10" height="11" viewBox="0 0 10 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.0583496" y="0.45636" width="9.56667" height="9.56667" rx="4.78333" fill="white" fill-opacity="0.3"/>
        </svg>`;
      }
    });
    selectedId = sliderData.id;
  };

  const onSelectSlider = (sliderData) => {
    if (!sliderData || !sliderData.id) {
      console.error('Invalid slider data passed to onSelectSlider');
      return;
    }
    integrateData(sliderData);
  };

  document.querySelectorAll('.city-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.city;
      const sliderData = slidersMenu.find(item => item.id === id);
      if (sliderData) onSelectSlider(sliderData);
    });
  });

  document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.addEventListener('click', () => {
      const sliderData = slidersMenu[index];
      if (sliderData) onSelectSlider(sliderData);
    });
  });

  document.querySelector('.slider-arrow.left')?.addEventListener('click', () => {
    const currentIndex = slidersMenu.findIndex(item => item.id === selectedId);
    const prevIndex = (currentIndex - 1 + slidersMenu.length) % slidersMenu.length;
    onSelectSlider(slidersMenu[prevIndex]);
  });
  document.querySelector('.slider-arrow.right')?.addEventListener('click', () => {
    const currentIndex = slidersMenu.findIndex(item => item.id === selectedId);
    const nextIndex = (currentIndex + 1) % slidersMenu.length;
    onSelectSlider(slidersMenu[nextIndex]);
  });

  const initialSlider = slidersMenu.find(item => item.id === selectedId);
  if (initialSlider) {
  integrateData(initialSlider);
}