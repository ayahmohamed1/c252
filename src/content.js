// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  // --- Secret Date / Password Protection ---
  password: {
    code: '128',
    title: 'enter a secret date',
    subtitle: 'a date only we know ♡',
    buttonText: 'UNLOCK ♡',
    errorMessages: [
      'no babee!',
      'no try 128',
    ],
    sticker: '/images/hello-kitty-crying.jpg',
  },

  welcome: {
    greeting: 'hello ',
    name: 'my love',
    question: 'would you like to open your gift?',
    yesButton: 'YES PLEASE',
    noButton: 'NO THANKS',
  },

  noThanks: {
    message: "i promise you'll like it",
    tryAgainButton: 'TRY AGAIN',
  },

  menu: {
    title: 'pick a gift',
    subtitle: 'choose one to open ↓',
    items: [
      { id: 'memories', icon: '📸', sticker: '/images/hello-kitty-camera.jpg', label: 'Captured\nMemories' },
      { id: 'flowers', icon: '🌷', sticker: '/images/hello-kitty-flowers.jpg', label: 'Virtual\nFlowers' },
      { id: 'song', icon: '🎵', sticker: '/images/hello-kitty-music.jpg', label: 'our\nsong' },
      { id: 'letter', icon: '💌', sticker: '/images/hello-kitty-cake.jpg', label: 'Love\nLetter' },
    ],
  },

  memories: {
    title: 'our memories',
    returnButton: 'RETURN',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️', tag: 'love' },
      { src: '/images/memory5.jpg', label: '❤️', tag: 'always' },
      { src: '/images/memory6.jpg', label: '❤️', tag: 'mine' },
      { src: '/images/memory7.jpg', label: '❤️', tag: 'us' },
    ],
  },



  flowers: {
    title: 'for you',
    returnButton: 'RETURN',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"You will always have a special place in my heart."`,
      `"Life is more beautiful with you by my side."`,
      `"No matter what happens, I will always be here."`,
      `"You are my favorite person and safest place."`,
      `"I am forever grateful that life brought me you."`,
      `"You deserve all the happiness this world can offer."`,
      `"Every year with you makes life more meaningful."`,
      `"I hope we never stop choosing each other. "`,
    ],
  },

  song: {
    title: 'our song',
    returnButton: 'RETURN',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    returnButton: 'RETURN',
    birthdayTitle: 'HAPPY BIRTHDAY',
    message: `جمان، كل عام وانتي بخير يا أجمل وأحن إنسانة بحياتي، وكل عام وانتي أقرب لقلبي من كل سنة راحت، وكل عام وانتي بخير وسعادة وراحة بال، يا رب تكون هالسنة من أجمل سنين عمرك، وتكون مليانة بالأشياء الحلوة اللي تشبه قلبك، وتتحقق فيها كل أمنياتك وأحلامك، وتشوفين فيها من الفرح أضعاف كل التعب اللي مريتي فيه.

يمكن ما أعرف أعبّر بالشكل اللي يليق فيك، ويمكن أحيانًا تعجزني الكلمات وما أعرف أوصف لك قد إيش انتي غالية عندي، بس اليوم بالذات أبي أحاول أقول لك كل الكلام اللي بقلبي، وأبيك تعرفين إن وجودك بحياتي مو شيء عادي أبدًا، وإنك من أجمل الأشياء اللي صارت لي، ومن الأشخاص اللي مهما حاولت أوصف مكانتهم ما راح أوفيهم حقهم.

من 2024 إلى اليوم، مرّت علينا أشياء كثير، عشنا أيام حلوة وأيام صعبة، ضحكنا وزعلنا، اختلفنا ويمكن مرّينا بلحظات ما كانت سهلة علينا أبدًا، بس رغم كل شيء، ورغم كل اللي صار، لسا متمسكين ببعض، ولسا وجودك يعني لي كثير، وهذا لحاله يخليني أستوعب قد إيش علاقتنا غالية علي وقد إيش انتي إنسانة ما أبي أخسرها. أنا ما أشوفك مجرد شخص مرّ بحياتي، أشوفك جزء كبير منها، وجزء من أيامي وتفاصيلي وذكرياتي، وأشوف إن كل اللي عشته معك له مكان ما يشبه أي شيء ثاني

جمان، أبيك تعرفين إنك جميلة، مو بس بشكلك، انتي جميلة بروحك، بقلبك، بطريقة كلامك، بتفاصيلك الصغيرة، بضحكتك وحتى بأبسط الأشياء اللي يمكن انتي ما تنتبهين لها بنفسك أحب تفاصيلك اللي يمكن تشوفينها عادية، وأحب طريقتك وأحب حتى الأشياء اللي تميزك عن غيرك، لأن ببساطة كل شيء فيك جميل مثلك

وأبيك تعرفين إنك مهمة بحياتي أكثر مما تتخيلين، وإن وجودك مو مرتبط بوقت حلو أو ظرف مناسب، أنا أبي أكون موجود معك بكل حالاتك، وقت فرحتك قبل حزنك، ووقت نجاحك قبل تعبك، وحتى بالأيام اللي ما تكونين فيها بخير وما يكون عندك كلام تقولينه. أبيك تعرفين إنك مو مضطرة تكونين قوية طول الوقت، ولا مضطرة تخفين زعلك أو تتظاهرين إن كل شيء تمام. إذا تعبتي، أنا موجود، وإذا ضاقت فيك الدنيا، أنا موجود، وإذا حسّيتي إن محد فاهمك، أبي أكون الشخص اللي تقدرين تجين له بدون ما تفكرين

وأوعدك إني مهما صار ما أخليك تحسين إنك لحالك، ومهما اختلفنا أو زعلنا، ما أبيك تشكين للحظة في مكانتك عندي أو في حبي لك. يمكن ما أكون دايم أعرف أتصرف صح، ويمكن أقصر بالتعبير أو ما أعرف أوصل لك اللي بداخلي، بس صدقيني عمري ما أبيك تحسين إنك مو مهمة أو إن وجودك شيء ممكن أستغني عنه بسهولة. أنا أبي أكون لك سند وأمان، أبي أكون الشخص اللي تلقينه جنبك في كل مرة تحتاجينه فيها، مو بس بالكلام، لكن بالأفعال

انتي ملجأي الوحيد والمكان اللي أحس فيه إني على طبيعتي و الشخص اللي أحب أشاركه تفاصيل يومي مهما كانت بسيطة. أحب إني أقول لك الأشياء اللي تصير معي، وأسمع منك وأكون جزء من يومك حتى لو ما كان عندنا شيء مهم نتكلم عنه. أحيانًا مجرد وجودك وكلامك يغيّر مزاجي ويخليني أحس إن الدنيا بخير، ويمكن ما أقول لك هالشي كثير، بس انتي فعلًا تسوين فرق كبير

وأتمنى من كل قلبي إنك تشوفين نفسك بعيوني ولو للحظة، عشان تعرفين وش قد انك انسانه جميله وقد إيش فيك أشياء حلوة يمكن انتي ما تشوفينها بنفسك. لا تقللين من نفسك أبدًا، ولا تخلين أي موقف أو أي شخص يخليك تشكين بقيمتك، لأنك تستاهلين كل شيء جميل يشبهك و يشبه روحك الحلوه

أبي أشوفك تحققين كل اللي تتمنينه، وأكون موجود أشوف فرحتك بكل إنجاز توصلين له، وأصفق لك على كل خطوة تخطينها، وأكون أول شخص يفرح لك من قلبه. أبي نعيش ذكريات أكثر ونسوي أشياء بسيطة تصير مع الوقت أجمل ذكرياتنا. أبي تمر علينا سنين كثيرة ونرجع نتذكر بدايتنا وكل اللي مرّينا فيه ونبتسم لأننا قدرنا نتجاوز أشياء كثيرة ولسا اخترنا بعض.

وإذا فيه شيء واحد أبيك تتأكدين منه في يوم ميلادك، فهو إنك مو شخص عابر بحياتي، ولا وجودك شيء مؤقت بالنسبة لي. انتي جمان، الإنسانة اللي لها مكانة خاصة ما يقدر أحد ياخذها، واللي مهما حاولت أوصف حبي لها ما راح تكفي رسالة ولا ألف رسالة.

شكرًا لأنك كنتي جزء من حياتي من 2024، شكرًا على كل لحظة حلوه وعلى كل ذكرى، وعلى كل مرة كنتي فيها قريبة مني، وحتى على الأيام الصعبة اللي علمتنا أشياء كثيرة عن بعض. شكرًا لأنك انتي، بكل تفاصيلك وبكل الأشياء اللي تميزك.

كل عام وانتي حبيبتي، وكل عام وانتي بخير يا جمان، ويا رب ما أشوف في عيونك إلا الفرح، ولا يمر عليك يوم إلا وانتي مرتاحة ومطمئنة. الله يحقق لك كل اللي تتمنينه، ويبعد عنك كل شيء يوجع قلبك، ويعوضك عن كل لحظة صعبة بأيام تليق بجمال قلبك و روحك 

وأخيرًا، أبيك تعرفين إني أحبك أكثر من قدرتي على التعبير، وإن مهما اختلفت الأيام وتغيرت الظروف، بتلقيني دايم أتمنى لك الخير وأبي أشوفك بخير، وبتلقيني جنبك. أتمنى تكون هذي سنة جديدة من عمرك وبداية لأشياء أجمل لنا ولك، وأتمنى أكون موجود في أعياد ميلادك الجاية كلها، ونحتفل سوا
عيد ميلاد سعيد يا أجمل و احلى جوجو أحبك، وأحب وجودك، وأحب كل شيء جمعني فيك، والله لا يحرمني منك ولا من وجودك بحياتي، ميلاد الهنا و العمر المديد عسى عامك سعيد و هنيه يانور عيوني`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
