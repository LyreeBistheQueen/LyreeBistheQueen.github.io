$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    // toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(300 , 615,  100, 20, "yellow");
createPlatform(500, 500, 100, 20, "yellow");
createPlatform(700, 415, 100, 20, "yellow");
createPlatform(975, 300, 100, 5, "yellow");
createPlatform(1200, 215, 50, 5, "yellow");



    // TODO 3 - Create Collectables
createCollectable("diamond", 350, 520);
createCollectable("diamond", 650, 350);
createCollectable("diamond", 950, 250);
createCollectable("steve", 1300, 100);


    
    // TODO 4 - Create Cannons
 createCannon("top", 100, 500);
  createCannon("right", 400, 1300);
  createCannon("top", 1370, 350);

    
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
