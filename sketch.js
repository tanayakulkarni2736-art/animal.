class Animal 
{
  constructor(br = "human", name = "nobody", lang = "silence") {
    // personal properties
    this.breed = br;
    this.name = name;
    this.language = lang;
}

  // personal function
  talk() 
  {
    console.log(this.language);
  }

  expressYourself() 
  {
    // string concatenation 
    console.log("Hello, I'm " + this.breed + ", I say " + this.language);
  }
}

function setup() {
  // create Black cat
  let blackcat = new Animal("Duke", "Duke", "bark - bark");
  blackcat.talk();
  blackcat.expressYourself();
}

setup();
