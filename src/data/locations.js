const locations = [
  {
    name: "GIET Degree College",
    label: "GIET Degree College",
    emoji: "🎓",
    lat: 17.071000164099654,
    lng: 81.86872037654595,
    type: "college",
    image: "/images/giet_degree.jpg"
  },
  {
    name: "GIET Engineering College",
    label: "GIET Engineering College",
    emoji: "🎓",
    lat: 17.06923121963494,
    lng: 81.86734330492835,
    type: "college",
    image: "/images/giet_engineering.jpg"
  },
  {
    name: "GIET Parking",
    label: "GIET Parking",
    emoji: "🅿️",
    lat: 17.069769591682373,
    lng: 81.86860621405127,
    type: "parking",
    image: "/images/giet_parking.jpg"
  },
  {
    name: "CV Raman Block",
    label: "C V Raman Block",
    emoji: "🏢",
    lat: 17.06855149413501,
    lng: 81.86771118878308,
    type: "block",
    image: "/images/raman_block.jpg"
  },
  {
    name: "GIET International Hostel",
    label: "GIET International Hostel",
    emoji: "🏨",
    lat: 17.066028433090725,
    lng: 81.8659087442787,
    type: "hostel",
    image: "https://webmaster.giet.ac.in/public/storage/user_storage/1/Hostels.jpg"
  },
  {
    name: "Gandhi Park",
    label: "Gandhi Park",
    emoji: "🌳",
    lat: 17.067294118637736,
    lng: 81.8677312967467,
    type: "park",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nrWMMU6wYOp7FRn-GghAtpR5J93lGuYE-naX3DVdsSL6tbmvO7ptsK4cr_WTEaVJjaTjEv-9EI7q5AOUDpsBpsZoSwq7Z_BTfDl6M6BnckOeO4f1eejp2A-hjA8q_rw9qyo9ZsQBg=w408-h544-k-no"
  },
  {
    name: "Cricket Ground",
    label: "Cricket Ground",
    emoji: "🏏",
    lat: 17.065039442791004,
    lng: 81.86878761570648,
    type: "sports",
    image: "/images/cricket_ground.jpg"
  },
  {
    name: "CFC",
    label: "CFC",
    emoji: "🍔",
    lat: 17.064887432105103,
    lng: 81.86751552329737,
    type: "food",
    image: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fgiet.ac.in%2Ffood-courts.html&psig=AOvVaw3nHnKGsYaNNjghZLF3o5Mx&ust=1753192523701000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOj1zJ-Nzo4DFQAAAAAdAAAAABAE"
  },
  {
    name: "RK Block",
    label: "RK Block",
    emoji: "🏢",
    lat: 17.064400997078284,
    lng: 81.86593600855605,
    type: "block",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nr9gc-7sVgsYqap6q3cmbve-LqP4GvNlYCJULHodDzFMjcBhJf-lEolZL8PRVhmT8ilZqatWxp51xqB2wPb0gwrjmiYZ1b0FCIznVcnRTVscfe9Zbbt6ZlxIBllMC8A_oxwXdw=w408-h906-k-no"
  },
  {
    name: "GIET Pharmacy",
    label: "GIET Pharmacy",
    emoji: "💊",
    lat: 17.063814116297745,
    lng: 81.86555720793658,
    type: "college",
    image: "https://i3c-medical-colleges-assets.blr1.digitaloceanspaces.com/2021/03/19/f8eb3009d378400dbc17c9c84deeb82e.jpg"
  },
  {
    name: "Campus Entrance",
    label: "Campus Entrance",
    emoji: "🚪",
    lat: 17.059727321828547,
    lng: 81.86918990402832,
    type: "entrance",
    image: "https://static.zollege.in/public/reviewPhotos/268744/inbound7812828463172821085.jpg"
  },
  {
    name: "ATM",
    label: "ATM",
    emoji: "🏧",
    lat: 17.059953021877636,
    lng: 81.869118470707,
    type: "atm",
    image: "https://giet.ac.in/public/assets/images/life/atm.jpg"
  },
  {
    name: "Godavari Global University",
    label: "Godavari Global University",
    emoji: "🎓",
    lat: 17.059919355750466,
    lng: 81.86806630342913,
    type: "college",
    image: "https://i.ytimg.com/vi/re5PWkoK3UA/hqdefault.jpg?sqp=-oaymwEmCOADEOgC8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGEgZShKMA8=&rs=AOn4CLCsIfOkfabffOabjtafhoFgmo_uVQ"
  },
  {
    name: "Bicycle Parking",
    label: "Bicycle Parking",
    emoji: "🚲",
    lat: 17.06022510581917,
    lng: 81.86907406938829,
    type: "parking"
  },
  {
    name: "Amphitheatre",
    label: "Amphitheatre",
    emoji: "🎭",
    lat: 17.06065332396847,
    lng: 81.86898019207035,
    type: "event",
    image: "https://i.ytimg.com/vi/H1kYJLyP8ZM/hqdefault.jpg"
  },
  {
    name: "Saraswati Devi Temple",
    label: "Saraswati Devi Temple",
    emoji: "🛕",
    lat: 17.060382803036298,
    lng: 81.86864625703939,
    type: "temple",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nroPkCPpbGjxWtHOCET2lDgF_8lqDhlf8FlB3bY0CV_YV3td_6bIIrQxKDdnIb8JSJuOfomxzXTqFVYie2WrMMft6fM1ZryXVbpk0OYLpTUDbbOFmDafBHNf4v48B10LYovbDBHEg=w408-h544-k-no"
  },
  {
    name: "VB Block",
    label: "VB Block",
    emoji: "🏢",
    lat: 17.06093230747887,
    lng: 81.86824689129733,
    type: "block",
    image: "https://www.google.com/imgres?q=giet%20rk%20block%20&imgurl=https%3A%2F%2Fwww.collegebatch.com%2Fstatic%2Fclg-gallery%2Fgodavari-institute-of-engineering-technology-rajahmundry-271568.jpg&imgrefurl=https%3A%2F%2Fwww.collegebatch.com%2F2599-godavari-global-university-campus-tour-rajahmundry&docid=6LaYSd4p-rtVbM&tbnid=dG_UiQa8JeCCuM&vet=12ahUKEwi_wMfIjc6OAxUz4DgGHdcIKegQM3oECB8QAA..i&w=750&h=500&hcb=2&ved=2ahUKEwi_wMfIjc6OAxUz4DgGHdcIKegQM3oECB8QAA"
  },
  {
    name: "Basketball Court",
    label: "Basketball Court",
    emoji: "🏀",
    lat: 17.062188748407614,
    lng: 81.86757633901581,
    type: "sports",
    image: "/images/basketball_court.jpg"
  },
  {
    name: "Food Court",
    label: "Food Court",
    emoji: "🍽️",
    lat: 17.06151693819443,
    lng: 81.86774531818808,
    type: "food",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AC9h4noyH5qA_LVi6oShN4x4BJJVwv_e8NwCIKfP5VKadtZt6uUNrgqES1JSf2SezLVpYK5iXyHbsdiWDmq9riPRHoIIGLZVXm5op5lgCXErKOFw9rmi1JSC1vggmOgTK1ClsLoAE8u_=w426-h240-k-no"
  },
  {
    name: "Food Stalls",
    label: "Food Stalls",
    emoji: "🌮",
    lat: 17.061381037361148,
    lng: 81.86802158572374,
    type: "food"
  },
  {
    name: "YUMMPY's FC",
    label: "YUMMPY's FC",
    emoji: "🍕",
    lat: 17.063304590354655,
    lng: 81.86788867878681,
    type: "food",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nolLYUzm_PrXUFMmfOKdrbKElH0xGWCax9gwT2bsXs7aVDB3TVOJvonfkAfA63sKXpSlrB9xCyRe4zcOSb8vILURZldZ1lN1tg4ZcpIIwcRX644V2DIRT-GB7h8EZYnajxNasZtzg=w507-h240-k-no"
  },
  {
    name: "Girls Hostel",
    label: "Girls Hostel",
    emoji: "👧🏽",
    lat: 17.06212185982877,
    lng: 81.86660550694629,
    type: "hostel"
  },
  {
    name: "Boys Hostel",
    label: "Boys Hostel",
    emoji: "👦🏽",
    lat: 17.063193674555052,
    lng: 81.86612807372933,
    type: "hostel"
  },
  {
    name: "APJ Block",
    label: "APJ Block",
    emoji: "🏫",
    lat: 17.062952644985486,
    lng: 81.8671365843448,
    type: "block",
    image: "/images/apj_block.jpg"
  },
  {
    name: "Library",
    label: "Library",
    emoji: "📚",
    lat: 17.064183431034888,
    lng: 81.86621926882675,
    type: "library",
    image: "/images/library.jpg"
  },
  {
    name: "Football Court",
    label: "Football Court",
    emoji: "⚽",
    lat: 17.062663741094624,
    lng: 81.86755614980216,
    type: "sports",
    image: "/images/football_court.jpg"
  },
  {
    name: "Entrance",
    label: "Entrance",
    emoji: "🚪",
    lat: 17.059983746458617,
    lng: 81.86912534171715,
    type: "entrance",
    image: "https://via.placeholder.com/150"
  }
];

export default locations;
