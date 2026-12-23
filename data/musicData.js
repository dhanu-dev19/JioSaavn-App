const musicData = [
  { id: 1, musictitle: 'Belageddu', image: 'https://picsum.photos/seed/music01/300/300', musicwriter: 'Vijay Prakash', desc:"" },
  { id: 2, musictitle: 'Anisuthide', image: 'https://picsum.photos/seed/music02/300/300', musicwriter: 'Sonu Nigam' },
  { id: 3, musictitle: 'Singara Siriye', image: 'https://picsum.photos/seed/music03/300/300', musicwriter: 'Vijay Prakash' },
  { id: 4, musictitle: 'Karabuu', image: 'https://picsum.photos/seed/music04/300/300', musicwriter: 'Chandan Shetty' },
  { id: 5, musictitle: 'Soul Of Dia', image: 'https://picsum.photos/seed/music05/300/300', musicwriter: 'Santhosh Narayanan' },
  { id: 6, musictitle: 'Ninnindale', image: 'https://picsum.photos/seed/music06/300/300', musicwriter: 'Sonu Nigam' },
  { id: 7, musictitle: 'Raataan Lambiyan', image: 'https://picsum.photos/seed/music07/300/300', musicwriter: 'Jubin Nautiyal' },
  { id: 8, musictitle: 'Kesariya', image: 'https://picsum.photos/seed/music08/300/300', musicwriter: 'Arijit Singh' },
  { id: 9, musictitle: 'Tum Hi Ho', image: 'https://picsum.photos/seed/music09/300/300', musicwriter: 'Arijit Singh' },
  { id: 10, musictitle: 'Apna Bana Le', image: 'https://picsum.photos/seed/music10/300/300', musicwriter: 'Arijit Singh' },
  { id: 11, musictitle: 'Perfect', image: 'https://picsum.photos/seed/music11/300/300', musicwriter: 'Ed Sheeran' },
  { id: 12, musictitle: 'Shape Of You', image: 'https://picsum.photos/seed/music12/300/300', musicwriter: 'Ed Sheeran' },
  { id: 13, musictitle: 'Blinding Lights', image: 'https://picsum.photos/seed/music13/300/300', musicwriter: 'The Weeknd' },
  { id: 14, musictitle: 'Faded', image: 'https://picsum.photos/seed/music14/300/300', musicwriter: 'Alan Walker' },
  { id: 15, musictitle: 'Night Changes', image: 'https://picsum.photos/seed/music15/300/300', musicwriter: 'One Direction' },
  { id: 16, musictitle: 'Until I Found You', image: 'https://picsum.photos/seed/music16/300/300', musicwriter: 'Stephen Sanchez' },
  { id: 17, musictitle: 'Heeriye', image: 'https://picsum.photos/seed/music17/300/300', musicwriter: 'Arijit Singh' },
  { id: 18, musictitle: 'Malang Sajna', image: 'https://picsum.photos/seed/music18/300/300', musicwriter: 'Sachet Tandon' },
  { id: 19, musictitle: 'Hukum', image: 'https://picsum.photos/seed/music19/300/300', musicwriter: 'Anirudh Ravichander' },
  { id: 20, musictitle: 'Arabic Kuthu', image: 'https://picsum.photos/seed/music20/300/300', musicwriter: 'Anirudh Ravichander' },
];




const musicData3 = [
  {
    id: 1,
    musictitle: "Yenammi Yenammi",
    image: "https://picsum.photos/seed/music41/300/300",
    musicwriter: "Vijay Prakash"
  },
  {
    id: 2,
    musictitle: "Chuttu Chuttu",
    image: "https://picsum.photos/seed/music42/300/300",
    musicwriter: "Ravindra Soragavi"
  },
  {
    id: 3,
    musictitle: "Natasaarvabhowma",
    image: "https://picsum.photos/seed/music43/300/300",
    musicwriter: "Vijay Prakash"
  },
  {
    id: 4,
    musictitle: "Dollu",
    image: "https://picsum.photos/seed/music44/300/300",
    musicwriter: "Vasuki Vaibhav"
  },
  {
    id: 5,
    musictitle: "Neene Modalu Neene Kone",
    image: "https://picsum.photos/seed/music45/300/300",
    musicwriter: "Sonu Nigam"
  },
  {
    id: 6,
    musictitle: "Ondu Malebillu",
    image: "https://picsum.photos/seed/music46/300/300",
    musicwriter: "Armaan Malik"
  },
  {
    id: 7,
    musictitle: "Psycho Saiyaan",
    image: "https://picsum.photos/seed/music47/300/300",
    musicwriter: "Sachet Tandon"
  },
  {
    id: 8,
    musictitle: "Tera Ban Jaunga",
    image: "https://picsum.photos/seed/music48/300/300",
    musicwriter: "Akhil Sachdeva"
  },
  {
    id: 9,
    musictitle: "Shayad",
    image: "https://picsum.photos/seed/music49/300/300",
    musicwriter: "Arijit Singh"
  },
  {
    id: 10,
    musictitle: "Hawayein",
    image: "https://picsum.photos/seed/music50/300/300",
    musicwriter: "Arijit Singh"
  },
  {
    id: 11,
    musictitle: "Vaaste",
    image: "https://picsum.photos/seed/music51/300/300",
    musicwriter: "Dhvani Bhanushali"
  },
  {
    id: 12,
    musictitle: "Dil Diyan Gallan",
    image: "https://picsum.photos/seed/music52/300/300",
    musicwriter: "Atif Aslam"
  },
  {
    id: 13,
    musictitle: "Vaseegara",
    image: "https://picsum.photos/seed/music53/300/300",
    musicwriter: "Bombay Jayashri"
  },
  {
    id: 14,
    musictitle: "Munbe Vaa",
    image: "https://picsum.photos/seed/music54/300/300",
    musicwriter: "Shreya Ghoshal"
  },
  {
    id: 15,
    musictitle: "Enjoy Enjaami",
    image: "https://picsum.photos/seed/music55/300/300",
    musicwriter: "Dhee and Arivu"
  },
  {
    id: 16,
    musictitle: "Kesariya Balam",
    image: "https://picsum.photos/seed/music56/300/300",
    musicwriter: "Traditional"
  },
  {
    id: 17,
    musictitle: "Heat Waves",
    image: "https://picsum.photos/seed/music57/300/300",
    musicwriter: "Glass Animals"
  },
  {
    id: 18,
    musictitle: "Stay",
    image: "https://picsum.photos/seed/music58/300/300",
    musicwriter: "The Kid LAROI and Justin Bieber"
  },
  {
    id: 19,
    musictitle: "Someone You Loved",
    image: "https://picsum.photos/seed/music59/300/300",
    musicwriter: "Lewis Capaldi"
  },
  {
    id: 20,
    musictitle: "Believer",
    image: "https://picsum.photos/seed/music60/300/300",
    musicwriter: "Imagine Dragons"
  }
];


const moreMusicData = [
  {
    id: 21,
    musictitle: "Kavalu Daari",
    image: "https://picsum.photos/seed/music21/300/300",
    musicwriter: "Vasuki Vaibhav"
  },
  {
    id: 22,
    musictitle: "Dwapara",
    image: "https://picsum.photos/seed/music22/300/300",
    musicwriter: "Jaskaran Singh"
  },
  {
    id: 23,
    musictitle: "Marali Manasaagide",
    image: "https://picsum.photos/seed/music23/300/300",
    musicwriter: "Shreya Ghoshal"
  },
  {
    id: 24,
    musictitle: "Usire Usire",
    image: "https://picsum.photos/seed/music24/300/300",
    musicwriter: "Sonu Nigam"
  },
  {
    id: 25,
    musictitle: "Jagave Neenu Gelathiye",
    image: "https://picsum.photos/seed/music25/300/300",
    musicwriter: "Shashank Sheshagiri"
  },
  {
    id: 26,
    musictitle: "Samajavaragamana",
    image: "https://picsum.photos/seed/music26/300/300",
    musicwriter: "Sid Sriram"
  },
  {
    id: 27,
    musictitle: "Butta Bomma",
    image: "https://picsum.photos/seed/music27/300/300",
    musicwriter: "Armaan Malik"
  },
  {
    id: 28,
    musictitle: "Inkem Inkem Inkem Kaavaale",
    image: "https://picsum.photos/seed/music28/300/300",
    musicwriter: "Sid Sriram"
  },
  {
    id: 29,
    musictitle: "Arabic Kuthu",
    image: "https://picsum.photos/seed/music29/300/300",
    musicwriter: "Anirudh Ravichander"
  },
  {
    id: 30,
    musictitle: "Why This Kolaveri Di",
    image: "https://picsum.photos/seed/music30/300/300",
    musicwriter: "Dhanush"
  },
  {
    id: 31,
    musictitle: "Vaathi Coming",
    image: "https://picsum.photos/seed/music31/300/300",
    musicwriter: "Anirudh Ravichander"
  },
  {
    id: 32,
    musictitle: "Rowdy Baby",
    image: "https://picsum.photos/seed/music32/300/300",
    musicwriter: "Dhanush and Dhee"
  },
  {
    id: 33,
    musictitle: "Agar Tum Saath Ho",
    image: "https://picsum.photos/seed/music33/300/300",
    musicwriter: "Alka Yagnik and Arijit Singh"
  },
  {
    id: 34,
    musictitle: "Ilahi",
    image: "https://picsum.photos/seed/music34/300/300",
    musicwriter: "Arijit Singh"
  },
  {
    id: 35,
    musictitle: "Channa Mereya",
    image: "https://picsum.photos/seed/music35/300/300",
    musicwriter: "Arijit Singh"
  },
  {
    id: 36,
    musictitle: "Love Me Like You Do",
    image: "https://picsum.photos/seed/music36/300/300",
    musicwriter: "Ellie Goulding"
  },
  {
    id: 37,
    musictitle: "Let Me Love You",
    image: "https://picsum.photos/seed/music37/300/300",
    musicwriter: "DJ Snake and Justin Bieber"
  },
  {
    id: 38,
    musictitle: "Counting Stars",
    image: "https://picsum.photos/seed/music38/300/300",
    musicwriter: "OneRepublic"
  },
  {
    id: 39,
    musictitle: "Dusk Till Dawn",
    image: "https://picsum.photos/seed/music39/300/300",
    musicwriter: "ZAYN and Sia"
  },
  {
    id: 40,
    musictitle: "Memories",
    image: "https://picsum.photos/seed/music40/300/300",
    musicwriter: "Maroon 5"
  }
];

const CHANNELS = [
  {
    id: '1',
    title: 'Carvaan',
    color: '#00a896',
    image: 'https://picsum.photos/seed/carvaan/200/150',
  },
  {
    id: '2',
    title: 'Romance',
    color: '#d96b8e',
    image: 'https://picsum.photos/seed/romance/200/150',
  },
  {
    id: '3',
    title: 'Dance',
    color: '#d63327',
    image: 'https://picsum.photos/seed/dance/200/150',
  },
  {
    id: '4',
    title: 'Workout',
    color: '#0096c7',
    image: 'https://picsum.photos/seed/workout/200/150',
  },
  {
    id: '5',
    title: 'The 1990s',
    color: '#c23da5',
    image: 'https://picsum.photos/seed/1990s/200/150',
  },
  {
    id: '6',
    title: 'Happy',
    color: '#f7b801',
    image: 'https://picsum.photos/seed/happy/200/150',
  },
  {
    id: '7',
    title: 'Best Of 2022',
    color: '#1b1d21',
    image: 'https://picsum.photos/seed/2022/200/150',
  },
  {
    id: '8',
    title: 'Chill',
    color: '#3d5a5c',
    image: 'https://picsum.photos/seed/chill/200/150',
  },
  {
    id: '9',
    title: 'Party',
    color: '#7c5cbf',
    image: 'https://picsum.photos/seed/party/200/150',
  },
  {
    id: '10',
    title: 'Best Of 2020',
    color: '#1f4e5f',
    image: 'https://picsum.photos/seed/2020/200/150',
  },
  {
    id: '11',
    title: 'Top JioTunes',
    color: '#8e5ea2',
    image: 'https://picsum.photos/seed/jiotunes/200/150',
  },
  {
    id: '12',
    title: 'The 2010s',
    color: '#f25c2a',
    image: 'https://picsum.photos/seed/2010s/200/150',
  },
];


const FAQS = [
  {
    id: '1',
    question: 'What is JioSaavn Pro?',
    answer:
      'JioSaavn Pro is a premium subscription that gives you ad-free music, unlimited downloads, HD audio quality, and unlimited JioTunes.',
  },
  {
    id: '2',
    question: 'How do I purchase or switch my plan?',
    answer:
      'Choose any pack above and complete the payment. You can switch or upgrade your plan anytime from your account settings.',
  },
  {
    id: '3',
    question: 'Why is my subscription missing?',
    answer:
      'Make sure you are logged in with the same mobile number or email used during purchase. If the issue persists, contact support.',
  },
  {
    id: '4',
    question: 'What should I do if my payment fails?',
    answer:
      'If any amount was deducted, it is usually refunded automatically within 5–7 business days. Try again with another payment method.',
  },
];



export { musicData, musicData3,moreMusicData,CHANNELS,FAQS }