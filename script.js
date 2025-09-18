// Add smooth scrolling to all nav links
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function (event) {
      event.preventDefault(); // Prevent default anchor behavior
      const targetId = this.getAttribute("href").substring(1); // Get target ID
      const targetElement = document.getElementById(targetId);
  
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" }); // Smooth scroll
      }
    });
  });
  let currentImageSet = 0;

  const imageSets = [
    [
      "https://upload.wikimedia.org/wikipedia/commons/6/65/Rohit_Sharma_Sydney.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/9/91/Rohit_Sharma_ODI.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/8e/Rohit_Sharma_Presentation.jpg"
    ],
    [
      "https://upload.wikimedia.org/wikipedia/commons/5/54/Rohit_Sharma_2020.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/7/7d/Rohit_Sharma_World_Cup.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/1f/Rohit_Sharma_Batting.jpg"
    ],
    [
      "https://upload.wikimedia.org/wikipedia/commons/1/19/Rohit_Sharma_2021.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/3/31/Rohit_Sharma_India.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/c/cf/Rohit_Sharma_2022.jpg"
    ]
  ];

  function changeImages() {
    currentImageSet = (currentImageSet + 1) % imageSets.length;
    const images = document.querySelectorAll('#imageGallery img');
    
    images.forEach((img, index) => {
      img.src = imageSets[currentImageSet][index];
    });
  }  