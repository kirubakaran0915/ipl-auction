;/* ===== js/seasons.js =====*/
/* Generated from assets/*.csv — real IPL retentions, auction pools and prices for 2008-2027.
   pl rows: [id, rating, base lakh, real sold price lakh (0 = retained), last team] */
const ROSTER = {"6":["Brendon McCullum","B","NZ"],"9":["Ishant Sharma","B","IN"],"20":["Virat Kohli","B","IN"],"22":["Wriddhiman Saha","B","IN"],"29":["Gautam Gambhir","B","IN"],"37":["Dinesh Karthik","B","IN"],"44":["Manoj Tiwary","B","IN"],"47":["MS Dhoni","B","IN"],"51":["Parthiv Patel","B","IN"],"52":["Piyush Chawla","B","IN"],"54":["Ravindra Jadeja","B","IN"],"56":["Shikhar Dhawan","B","IN"],"58":["Suresh Raina","B","IN"],"62":["Shane Watson","B","AUS"],"66":["Yusuf Pathan","B","IN"],"67":["Yuvraj Singh","B","IN"],"74":["Dhawal Kulkarni","B","IN"],"75":["Harbhajan Singh","B","IN"],"81":["Vinay Kumar","B","IN"],"82":["Rohit Sharma","B","IN"],"84":["Robin Uthappa","B","IN"],"101":["Dwayne Bravo","B","WI"],"105":["Ajinkya Rahane","B","IN"],"107":["Saurabh Tiwary","B","IN"],"115":["Dale Steyn","B","SA"],"119":["Manish Pandey","B","IN"],"127":["AB de Villiers","B","SA"],"129":["Pradeep Sangwan","B","IN"],"146":["Amit Mishra","B","IN"],"159":["Shreevats Goswami","W","IN"],"167":["Jean-Paul Duminy","A","SA"],"170":["Ravichandran Ashwin","B","IN"],"171":["Lasith Malinga","B","SL"],"175":["Chris Gayle","B","WI"],"179":["Moises Henriques","B","AUS"],"185":["Karn Sharma","B","IN"],"186":["Anureet Singh","B","IN"],"188":["David Warner","B","AUS"],"203":["Murali Vijay","B","IN"],"204":["Naman Ojha","B","IN"],"225":["Cheteshwar Pujara","B","IN"],"230":["Aditya Tare","B","IN"],"231":["Ambati Rayudu","B","IN"],"237":["Eoin Morgan","B","ENG"],"242":["Bipul Sharma","S","IN"],"244":["Kieron Pollard","B","WI"],"250":["Umesh Yadav","B","IN"],"255":["Harpreet Singh Bhatia","B","IN"],"256":["Mandeep Singh","B","IN"],"257":["Kedar Jadhav","B","IN"],"266":["Jaydev Unadkat","B","IN"],"269":["Mitchell Marsh","B","AUS"],"276":["Aaron Finch","B","AUS"],"277":["Stuart Binny","B","IN"],"280":["Tim Southee","B","NZ"],"283":["Daniel Christian","A","AUS"],"284":["Ishank Jaggi","B","IN"],"285":["Mayank Agarwal","B","IN"],"296":["Shahbaz Nadeem","B","IN"],"301":["Shakib Al Hasan","B","BAN"],"302":["Matthew Wade","B","AUS"],"307":["Varun Aaron","B","IN"],"312":["Faf du Plessis","B","SA"],"316":["Colin Ingram","B","SA"],"317":["Bhuvneshwar Kumar","B","IN"],"327":["Shrikant Mundhe","A","IN"],"330":["Glenn Maxwell","B","AUS"],"334":["Suryakumar Yadav","B","IN"],"335":["Steven Smith","B","AUS"],"336":["Ankit Sharma","B","IN"],"339":["Harshal Patel","B","IN"],"341":["Sunil Narine","B","WI"],"349":["David Miller","B","SA"],"351":["Pawan Negi","B","IN"],"360":["Gurkeerat Singh Mann","B","IN"],"363":["Andre Russell","B","WI"],"365":["Chris Lynn","B","AUS"],"368":["Jasprit Bumrah","B","IN"],"369":["Karun Nair","B","IN"],"370":["Mitchell Johnson","B","AUS"],"371":["Hanuma Vihari","B","IN"],"372":["Ankit Rajpoot","B","IN"],"373":["Ben Laughlin","B","AUS"],"376":["Manan Vohra","B","IN"],"377":["Mohammed Shami","B","IN"],"379":["Rishi Dhawan","B","IN"],"380":["Chris Morris","B","SA"],"381":["KL Rahul","B","IN"],"382":["Siddarth Kaul","B","IN"],"383":["Mohit Sharma","B","IN"],"386":["Sanju Samson","B","IN"],"388":["Quinton de Kock","B","SA"],"389":["Jason Holder","B","WI"],"391":["Yuzvendra Chahal","B","IN"],"394":["Sachin Baby","B","IN"],"395":["Kane Richardson","B","AUS"],"400":["Pravin V Tambe","S","IN"],"402":["Sandeep Sharma","B","IN"],"403":["Nathan Coulter-Nile","B","AUS"],"404":["Axar Patel","B","IN"],"406":["James Neesham","B","NZ"],"407":["Mitchell Starc","B","AUS"],"409":["Apoorv Wankhade","B","IN"],"411":["Rilee Rossouw","B","SA"],"412":["Rahul Tewatia","B","IN"],"414":["Imran Tahir","S","SA"],"417":["Vijay Shankar","B","IN"],"418":["Ben Cutting","B","AUS"],"421":["Shreyas Gopal","B","IN"],"422":["Pat Cummins","B","AUS"],"426":["Shreyas Iyer","B","IN"],"427":["Deepak Hooda","B","IN"],"428":["KC Cariappa","B","IN"],"429":["Kane Williamson","B","NZ"],"430":["Sean Abbott","B","AUS"],"431":["Trent Boult","B","NZ"],"432":["Jagadeesha Suchith","B","IN"],"433":["David Wiese","B","SA"],"434":["Hardik Pandya","B","IN"],"436":["Sarfaraz Khan","B","IN"],"437":["Jayant Yadav","B","IN"],"439":["Shardul Thakur","B","IN"],"442":["Barinder Sran","B","IN"],"443":["Jos Buttler","B","ENG"],"444":["Murugan Ashwin","B","IN"],"445":["Colin Munro","B","NZ"],"446":["Carlos Brathwaite","B","WI"],"447":["Ishan Kishan","B","IN"],"448":["Marcus Stoinis","B","AUS"],"449":["Pardeep Sahu","B","IN"],"450":["Adam Milne","B","NZ"],"451":["Mustafizur Rahman","B","BAN"],"452":["Kuldeep Yadav","B","IN"],"453":["Akshdeep Nath","B","IN"],"454":["Krunal Pandya","B","IN"],"456":["Martin Guptill","B","NZ"],"457":["Travis Head","B","AUS"],"459":["Nikhil Naik","B","IN"],"460":["Rishabh Pant","B","IN"],"463":["Sam Billings","B","ENG"],"465":["Swapnil Singh","B","IN"],"467":["Adam Zampa","B","AUS"],"468":["Chris Jordan","B","ENG"],"471":["Nitish Rana","B","IN"],"472":["Deepak Chahar","B","IN"],"474":["Aniket Choudhary","B","IN"],"475":["Rashid Khan","B","AFG"],"476":["Tymal Mills","B","ENG"],"477":["Ben Stokes","B","ENG"],"478":["Chris Woakes","B","ENG"],"479":["Jason Roy","B","ENG"],"480":["Billy Stanlake","B","AUS"],"481":["Rahul Chahar","B","IN"],"482":["T Natarajan","B","IN"],"483":["Vishnu Vinod","W","IN"],"484":["Basil Thampi","B","IN"],"485":["Tejas Baroka","B","IN"],"486":["Rahul Tripathi","B","IN"],"487":["Colin de Grandhomme","A","NZ"],"488":["Andrew Tye","B","AUS"],"489":["Lockie Ferguson","B","NZ"],"490":["Mohammad Nabi","B","AFG"],"491":["Mohammed Siraj","B","IN"],"492":["Kagiso Rabada","B","SA"],"493":["Washington Sundar","A","IN"],"494":["Nathu Singh","B","IN"],"499":["Sheldon Jackson","B","IN"],"500":["Rovman Powell","B","WI"],"501":["Matt Henry","B","NZ"],"502":["Avesh Khan","P","IN"],"503":["Evin Lewis","B","WI"],"504":["Mayank Markande","S","IN"],"505":["Mark Wood","P","ENG"],"506":["Kulwant Khejroliya","B","IN"],"507":["Mujeeb Ur Rahman","S","AFG"],"508":["Rinku Singh","B","IN"],"509":["D Arcy Short","B","AUS"],"510":["Krishnappa Gowtham","B","IN"],"511":["Shivam Mavi","P","IN"],"512":["Tom Curran","A","ENG"],"513":["Akila Dananjaya","B","SL"],"514":["Shubman Gill","B","IN"],"515":["Heinrich Klaasen","W","SA"],"516":["Jofra Archer","P","ENG"],"517":["Ricky Bhui","B","IN"],"519":["Prithvi Shaw","B","IN"],"520":["Alex Hales","B","ENG"],"522":["Mahipal Lomror","B","IN"],"523":["KM Asif","P","IN"],"524":["Lungi Ngidi","P","SA"],"525":["David Willey","A","ENG"],"526":["Dhruv Shorey","B","IN"],"527":["Prasidh Krishna","P","IN"],"528":["Moeen Ali","A","ENG"],"529":["Prashant Chopra","W","IN"],"530":["Abhishek Sharma","A","IN"],"532":["Javon Searles","A","WI"],"533":["Sandeep Lamichhane","S","NEP"],"534":["Khaleel Ahmed","B","IN"],"535":["Navdeep Saini","B","IN"],"536":["Shivam Dube","A","IN"],"537":["Shimron Hetmyer","B","WI"],"538":["Jonny Bairstow","W","ENG"],"539":["Keemo Paul","A","WI"],"540":["Rasikh Salam Dar","P","IN"],"541":["Nicholas Pooran","B","WI"],"542":["Sam Curran","A","ENG"],"543":["Varun Chakaravarthy","S","IN"],"544":["Hardus Viljoen","P","SA"],"545":["Mitchell Santner","A","NZ"],"546":["Prayas Barman","B","IN"],"547":["Jason Behrendorff","P","AUS"],"548":["Alzarri Joseph","P","WI"],"550":["Harry Gurney","P","ENG"],"551":["Sudhesan Midhun","S","IN"],"552":["Siddhesh Lad","B","IN"],"553":["Riyan Parag","A","IN"],"554":["Joe Denly","A","ENG"],"555":["Liam Livingstone","A","ENG"],"556":["Milind Kumar","B","IN"],"557":["Ashton Turner","A","AUS"],"558":["Arshdeep Singh","P","IN"],"559":["Harpreet Brar","S","IN"],"560":["Sherfane Rutherford","A","WI"],"561":["Prithvi Raj Yarra","P","IN"],"562":["Oshane Thomas","P","WI"],"563":["Anukul Roy","A","IN"],"565":["Prabhsimran Singh","W","IN"],"566":["Anmolpreet Singh","B","IN"],"568":["Anrich Nortje","P","SA"],"569":["Ravi Bishnoi","S","IN"],"570":["Sheldon Cottrell","P","WI"],"571":["Devdutt Padikkal","B","IN"],"572":["Josh Philippe","W","AUS"],"573":["Priyam Garg","B","IN"],"574":["Ruturaj Gaikwad","B","IN"],"575":["Yashasvi Jaiswal","B","IN"],"576":["Josh Hazlewood","B","AUS"],"577":["Kamlesh Nagarkoti","P","IN"],"578":["Isuru Udana","A","SL"],"579":["Abdul Samad","A","IN"],"580":["Kartik Tyagi","P","IN"],"581":["Chris Green","A","AUS"],"582":["Narayan Jagadeesan","W","IN"],"583":["Alex Carey","W","AUS"],"584":["Tom Banton","W","ENG"],"585":["Lalit Yadav","A","IN"],"586":["Tushar Deshpande","P","IN"],"587":["Shahbaz Ahmed","A","IN"],"588":["Daniel Sams","A","AUS"],"589":["Monu Kumar","A","IN"],"590":["Praveen Dubey","B","IN"],"591":["Kyle Jamieson","P","NZ"],"592":["Marco Jansen","A","SA"],"593":["Rajat Patidar","B","IN"],"594":["Chetan Sakariya","P","IN"],"595":["Jhye Richardson","P","AUS"],"596":["Shahrukh Khan","B","IN"],"597":["Riley Meredith","P","AUS"],"598":["Virat Singh","B","IN"],"599":["Jalaj Saxena","B","IN"],"600":["Lukman Meriwala","P","IN"],"601":["Ripal Patel","A","IN"],"602":["Fabian Allen","A","WI"],"603":["Anuj Rawat","W","IN"],"604":["Dawid Malan","B","ENG"],"605":["Srikar Bharat","W","IN"],"606":["Wanindu Hasaranga","A","SL"],"607":["Venkatesh Iyer","A","IN"],"608":["Aiden Markram","B","SA"],"609":["Adil Rashid","S","ENG"],"610":["Ishan Porel","P","IN"],"611":["Tim David","B","AUS"],"612":["Nathan Ellis","P","AUS"],"614":["Tim Seifert","W","NZ"],"615":["Akash Maharaj Singh","P","IN"],"616":["Glenn Phillips","A","NZ"],"617":["Umran Malik","P","IN"],"618":["Kuldip Yadav","P","IN"],"619":["Devon Conway","W","NZ"],"620":["Akash Deep","P","IN"],"621":["Odean Smith","A","WI"],"622":["Bhanuka Rajapaksa","W","SL"],"623":["Raj Bawa","A","IN"],"624":["Tilak Varma","B","IN"],"625":["Ayush Badoni","A","IN"],"626":["Abhinav Manohar","B","IN"],"627":["Mohsin Khan","P","IN"],"628":["Dushmantha Chameera","P","SL"],"629":["Romario Shepherd","A","WI"],"630":["Dwaine Pretorius","A","SA"],"631":["Mukesh Choudhary","P","IN"],"632":["Jitesh Sharma","B","IN"],"633":["Vaibhav Arora","P","IN"],"634":["Dewald Brevis","B","SA"],"635":["Sai Sudharsan","B","IN"],"636":["Darshan Nalkande","A","IN"],"637":["Maheesh Theekshana","S","SL"],"638":["Ramandeep Singh","A","IN"],"639":["Shashank Singh","B","IN"],"640":["Rassie van der Dussen","B","SA"],"641":["Kuldeep Sen","P","IN"],"642":["Suyash Prabhudessai","A","IN"],"643":["Yash Dayal","P","IN"],"644":["Aman Khan","A","IN"],"645":["Obed McCoy","P","WI"],"646":["Hrithik Shokeen","A","IN"],"647":["Daryl Mitchell","A","NZ"],"648":["Baba Indrajith","W","IN"],"649":["Harshit Rana","P","IN"],"650":["Kumar Kartikeya","S","IN"],"651":["Simarjeet Singh","P","IN"],"652":["Fazalhaq Farooqi","P","AFG"],"653":["Karan Sharma","A","IN"],"654":["Ravisrinivasan Sai Kishore","A","IN"],"655":["Tristan Stubbs","W","SA"],"656":["Matheesha Pathirana","P","SL"],"657":["Prashant Solanki","S","IN"],"658":["Sanjay Yadav","B","IN"],"659":["Abhijeet Tomar","B","IN"],"660":["Prerak Mankad","A","IN"],"661":["Joshua Little","P","IRE"],"662":["Rajvardhan Hangargekar","A","IN"],"663":["Kyle Mayers","A","WI"],"664":["Mukesh Kumar","P","IN"],"665":["Rahmanullah Gurbaz","W","AFG"],"666":["Sikandar Raza","A","ZIM"],"667":["Arshad Khan","A","IN"],"668":["Cameron Green","A","AUS"],"669":["Harry Brook","B","ENG"],"671":["Nehal Wadhera","B","IN"],"672":["Reece Topley","P","ENG"],"673":["Yash Thakur","P","IN"],"674":["Abishek Porel","W","IN"],"675":["Dhruv Jurel","W","IN"],"676":["Matthew Short","B","AUS"],"677":["Suyash Sharma","S","IN"],"679":["Mohit Rathee","A","IN"],"680":["Yash Dhull","B","IN"],"681":["Atharva Taide","B","IN"],"682":["Vijaykumar Vyshak","P","IN"],"683":["Yudhvir Singh Charak","P","IN"],"684":["Arjun Tendulkar","A","IN"],"685":["Duan Jansen","P","SA"],"686":["Noor Ahmad","S","AFG"],"687":["Naveen-ul-Haq","P","AFG"],"688":["Litton Das","W","BAN"],"689":["Philip Salt","W","ENG"],"690":["Mayank Dagar","A","IN"],"691":["Abdul Basith","A","IN"],"692":["Gurnoor Brar","P","IN"],"693":["Akeal Hosein","S","WI"],"694":["Shaik Rasheed","B","IN"],"695":["Sonu Yadav","A","IN"],"696":["Akash Madhwal","P","IN"],"697":["Raghav Goyal","S","IN"],"698":["Joe Root","B","ENG"],"699":["Vivrant Sharma","A","IN"],"700":["Dasun Shanaka","A","SL"],"701":["Sanvir Singh","A","IN"],"702":["Nitish Kumar Reddy","A","IN"],"703":["Donovan Ferreira","W","SA"],"704":["Himanshu Sharma","S","IN"],"705":["Subhransu Senapati","B","IN"],"706":["Rachin Ravindra","A","NZ"],"707":["Sameer Rizvi","B","IN"],"708":["Shai Hope","W","WI"],"709":["Sumit Kumar","A","IN"],"710":["Tanay Thyagarajan","A","IN"],"711":["Azmatullah Omarzai","A","AFG"],"712":["Gerald Coetzee","P","SA"],"713":["Luke Wood","P","ENG"],"714":["Nandre Burger","P","SA"],"715":["Naman Dhir","B","IN"],"716":["Spencer Johnson","P","AUS"],"717":["Shams Mulani","A","IN"],"718":["Kwena Maphaka","P","SA"],"719":["Angkrish Raghuvanshi","B","IN"],"720":["Manimaran Siddharth","S","IN"],"721":["Mayank Yadav","P","IN"],"722":["Shubham Dubey","B","IN"],"723":["Ashutosh Sharma","A","IN"],"724":["Saurav Chauhan","W","IN"],"726":["Jake Fraser-McGurk","B","AUS"],"727":["Kumar Kushagra","W","IN"],"729":["Will Jacks","A","ENG"],"731":["Shamar Joseph","P","WI"],"732":["Nuwan Thushara","P","SL"],"733":["Lizaad Williams","P","SA"],"734":["Arshin Kulkarni","A","IN"],"735":["Richard Gleeson","P","ENG"],"736":["Manav Suthar","A","IN"],"737":["Anshul Kamboj","A","IN"],"740":["Vidhwath Kaverappa","P","IN"],"741":["Tom Kohler-Cadmore","W","ENG"],"743":["Aniket Verma","B","IN"],"744":["Satyanarayana Raju","P","IN"],"745":["Robin Minz","W","IN"],"746":["Ryan Rickelton","W","SA"],"747":["Vignesh Puthur","S","IN"],"748":["Digvesh Singh Rathi","S","IN"],"749":["Prince Yadav","P","IN"],"750":["Tripurana Vijay","A","IN"],"751":["Vipraj Nigam","A","IN"],"752":["Priyansh Arya","B","IN"],"753":["Suryansh Shedge","A","IN"],"754":["Manoj Bhandage","A","IN"],"755":["Jamie Overton","A","ENG"],"757":["Zeeshan Ansari","S","IN"],"758":["Ashwani Kumar","P","IN"],"759":["Kamindu Mendis","A","SL"],"760":["Corbin Bosch","A","SA"],"761":["Eshan Malinga","P","SL"],"762":["Himmat Singh","B","IN"],"763":["Josh Inglis","W","AUS"],"764":["Xavier Bartlett","P","AUS"],"765":["Vaibhav Sooryavanshi","B","IN"],"766":["Ayush Mhatre","B","IN"],"767":["Jacob Bethell","A","ENG"],"768":["Karim Janat","A","AFG"],"769":["Ashok Sharma","P","IN"],"770":["Kunal Singh Rathore","W","IN"],"771":["Urvil Patel","W","IN"],"772":["Madhav Tiwari","A","IN"],"773":["Mitchell Owen","A","AUS"],"774":["Harsh Dubey","A","IN"],"777":["Matthew Breetzke","W","SA"],"778":["Musheer Khan","A","IN"],"780":["Abhinandan Singh","P","IN"],"782":["Jacob Duffy","P","NZ"],"783":["Salil Arora","W","IN"],"784":["AM Ghazanfar","S","AFG"],"786":["Finn Allen","B","NZ"],"787":["Brijesh Sharma","P","IN"],"788":["Kartik Sharma","W","IN"],"789":["Cooper Connolly","A","AUS"],"790":["Mukul Choudhary","W","IN"],"791":["Pathum Nissanka","B","SL"],"792":["Shivang Kumar","A","IN"],"793":["Prashant Veer","A","IN"],"794":["Auqib Nabi","P","IN"],"795":["Gurjapneet Singh","P","IN"],"797":["Lhuan-dre Pretorius","W","SA"],"798":["Praful Hinge","P","IN"],"799":["Sakib Hussain","P","IN"],"800":["Mayank Rawat","A","IN"],"801":["Yash Raj Punja","S","IN"],"802":["Danish Malewar","B","IN"],"803":["Krish Bhagat","A","IN"],"804":["Dilshan Madushanka","P","SL"],"805":["Ravi Singh","W","IN"],"806":["Sahil Parakh","B","IN"],"807":["Raghu Sharma","S","IN"],"808":["Ramakrishna Ghosh","A","IN"],"809":["Nishant Sindhu","A","IN"],"810":["Smaran Ravichandran","B","IN"],"811":["Akshat Raghuwanshi","B","IN"],"812":["Ben Dwarshuis","P","AUS"],"813":["Saurabh Dubey","P","IN"],"814":["Sushant Mishra","P","IN"],"815":["Tejasvi Dahiya","W","IN"],"816":["Jordan Cox","W","ENG"],"817":["Ajay Jadav Mandal","A","IN"],"818":["Aman Rao Perala","B","IN"],"819":["Amit Kumar","S","IN"],"820":["Atharva Ankolekar","A","IN"],"821":["Brydon Carse","P","ENG"],"823":["Daksh Kamra","A","IN"],"825":["Emanjot Chahal","A","IN"],"826":["Harnoor Pannu","B","IN"],"827":["Jack Edwards","A","AUS"],"828":["Kanishk Chouhan","A","IN"],"829":["Krains Fuletra","S","IN"],"830":["Luvnith Sisodia","W","IN"],"832":["Mangesh Yadav","A","IN"],"833":["Mohammed Salahuddin Izhar","P","IN"],"834":["Naman Tiwari","P","IN"],"835":["Onkar Tukaram Tarmale","P","IN"],"836":["Pyla Avinash","B","IN"],"840":["Sarthak Ranjan","B","IN"],"841":["Satvik Deswal","A","IN"],"842":["Vicky Ostwal","S","IN"],"843":["Vihaan Malhotra","A","IN"],"844":["Vishal Nishad","S","IN"],"845":["Zakary Foulkes","A","NZ"],"846":["Mahli Beardman","P","AUS"],"847":["Sonny Baker","P","ENG"],"849":["Bevon Jacobs","B","NZ"],"857":["Nathan Smith","A","NZ"],"865":["Nikhil Chaudhary","A","AUS"],"885":["Benny Howell","A","ENG"],"886":["Aniruddha Joshi","A","IN"],"887":["Ben Duckett","B","ENG"],"888":["Bavanaka Sandeep","A","IN"],"889":["Bandaru Ayyappa","P","IN"],"890":["Baltej Singh","P","IN"],"891":["Mehdi Hassan","S","IN"],"892":["Manzoor Dar","B","IN"],"893":["Chama V Milind","P","IN"],"894":["Jatin Saxena","A","IN"],"895":["Ankush Bains","W","IN"],"896":["Chamika Karunaratne","A","SL"],"897":["Pankaj Jaswal","P","IN"],"898":["Ravikumar Samarth","B","IN"],"899":["Writtick Chatterjee","A","IN"],"900":["Cameron Delport","A","SA"],"901":["Ashwin Hebbar","B","IN"],"902":["Tanmay Agarwal","B","IN"],"903":["Saurabh Kumar","A","IN"],"904":["MD Nidheesh","P","IN"],"905":["Pavan Deshpande","A","IN"],"906":["Kshitiz Sharma","B","IN"],"907":["Chaitanya Bishnoi","A","USA"],"908":["Sayan Ghosh","P","IN"],"909":["Mohammed Azharuddeen","W","IN"],"910":["Zahir Khan","S","AFG"],"911":["Samarth Vyas","B","IN"],"912":["Kanishk Seth","P","IN"],"913":["Shubham Ranjane","A","USA"],"914":["Hari Nishanth","B","IN"],"915":["Upendra Yadav","W","IN"],"916":["Sharad Lumba","B","USA"],"917":["Tajinder Dhillon","A","USA"],"918":["Tajinder Singh","B","IN"],"919":["Manjot Kalra","B","IN"],"920":["Utkarsh Singh","A","IN"],"921":["Jhathavedh Subramanyan","S","IN"],"922":["Pratham Singh","A","IN"],"923":["Agnivesh Ayachi","P","IN"],"924":["Krishnan Shrijith","W","IN"],"925":["Aaron Hardie","A","AUS"],"926":["Aryaman Birla","B","IN"],"927":["Aryan Juyal","W","IN"],"928":["Harishankar Reddy","P","IN"],"929":["Gus Atkinson","A","ENG"],"930":["Dominic Drakes","P","WI"],"931":["Anunay Singh","A","IN"],"932":["Shivalik Sharma","A","IN"],"933":["Yuvraj Chaudhary","A","IN"],"934":["Abid Mushtaq","A","IN"],"935":["Digvijay Deshmukh","P","IN"],"936":["Akash Vashist","S","IN"],"937":["Prince Balwant Rai","A","IN"],"938":["Rahul Buddhi","A","IN"],"939":["Bhagath Varma","A","IN"],"940":["Ansh Patel","A","IN"],"941":["Shubham Garhwal","A","IN"],"942":["Aneeshwar Gautam","A","IN"],"943":["Ramesh Kumar","A","IN"],"944":["Shivam Singh","B","IN"],"945":["Rajan Kumar","P","IN"],"946":["Avinash Singh","P","IN"],"947":["Manvanth Kumar L","A","IN"],"948":["Aravelly Avanish","W","IN"],"949":["Swastik Chikara","B","IN"],"950":["Prince Choudhary","S","IN"],"951":["Vishwanath Singh","B","IN"],"952":["Andre Siddarth C","B","IN"],"953":["Vansh Bedi","W","IN"],"957":["Pukhraj Mann","B","IN"],"958":["Uday Saharan","A","IN"],"961":["Sukhdeep Singh Bajwa","A","IN"],"962":["Vikalp Tiwari","A","IN"],"964":["SDNV Prasad","W","IN"],"965":["Siddharth Joon","W","IN"],"967":["Abhilash Shetty","P","IN"],"969":["Pratyush Kumar","P","IN"],"970":["Raj Limbani","A","IN"],"971":["Badal Rawat","S","IN"],"972":["Bailapudi Yeswanth","S","IN"],"974":["Kartik Chadha","A","IN"],"976":["Dan Lawrence","A","ENG"],"977":["James Coles","A","ENG"],"980":["Kodimela Himateja","B","IN"],"983":["Md Kounain Quraishi","A","IN"],"985":["Samant Jakhar","B","IN"],"993":["Vivek Shelar","B","IN"],"1002":["Paul Walter","A","ENG"],"1003":["Rahul Kumar","B","IN"],"1007":["Kartik Yadav","S","IN"],"1019":["Navpreet Singh","P","IN"],"1042":["Aryaman Singh","A","IN"],"1052":["JJ Basson","A","SA"],"1065":["Sairaj Patil","A","IN"],"1085":["Divyansh Joshi","A","IN"],"1100":["Yash Rathod","B","IN"],"1106":["Rohan Rana","A","IN"],"1109":["Nahid Rana","P","BAN"],"10001":["Andrew Symonds","B","AUS"],"10002":["Sanath Jayasuriya","A","SL"],"10003":["Irfan Pathan","B","IN"],"10004":["Brett Lee","B","AUS"],"10005":["Jacques Kallis","B","SA"],"10006":["RP Singh","B","IN"],"10007":["Adam Gilchrist","B","AUS"],"10008":["Kumar Sangakkara","B","SL"],"10009":["Albie Morkel","B","SA"],"10010":["Jacob Oram","B","NZ"],"10011":["Mohammad Kaif","B","IN"],"10012":["Shahid Afridi","S","PAK"],"10013":["Mohammad Asif","P","PAK"],"10014":["Daniel Vettori","B","NZ"],"10015":["David Hussey","B","AUS"],"10016":["S Sreesanth","B","IN"],"10017":["Muttiah Muralitharan","B","SL"],"10018":["Herschelle Gibbs","B","SA"],"10019":["Shaun Pollock","P","SA"],"10020":["Anil Kumble","S","IN"],"10021":["Cameron White","B","AUS"],"10022":["Shoaib Malik","P","PAK"],"10023":["Mahela Jayawardene","B","SL"],"10024":["Mark Boucher","B","SA"],"10025":["Shane Warne","S","AUS"],"10026":["Zaheer Khan","B","IN"],"10027":["Murali Kartik","B","IN"],"10028":["Shoaib Akhtar","P","PAK"],"10029":["Ricky Ponting","B","AUS"],"10030":["Matthew Hayden","B","AUS"],"10031":["VVS Laxman","B","IN"],"10032":["Ajit Agarkar","B","IN"],"10033":["Glenn McGrath","P","AUS"],"10034":["Stephen Fleming","B","NZ"],"10035":["James Hopes","B","AUS"],"10036":["Munaf Patel","B","IN"],"10037":["Graeme Smith","B","SA"],"10038":["Michael Hussey","B","AUS"],"10039":["Tillakaratne Dilshan","B","SL"],"10040":["Farveez Maharoof","P","SL"],"10041":["Joginder Sharma","B","IN"],"10042":["Ramnaresh Sarwan","B","WI"],"10043":["Younis Khan","B","PAK"],"10044":["Chaminda Vaas","P","SL"],"10045":["Makhaya Ntini","P","SA"],"10046":["Shivnarine Chanderpaul","B","WI"],"10047":["Simon Katich","B","AUS"],"10048":["Scott Styris","B","NZ"],"10049":["Ramesh Powar","B","IN"],"10050":["Dilhara Fernando","P","SL"],"10051":["Kamran Akmal","W","PAK"],"10052":["Umar Gul","P","PAK"],"10053":["Wasim Jaffer","B","IN"],"10054":["Misbah-ul-Haq","B","PAK"],"10055":["Tatenda Taibu","B","ZIM"],"10056":["Nuwan Zoysa","P","SL"],"10057":["Chamara Silva","B","SL"],"10058":["Dimitri Mascarenhas","B","ENG"],"10059":["Mohammad Hafeez","A","PAK"],"10060":["Ross Taylor","B","NZ"],"10061":["Salman Butt","B","PAK"],"10062":["Sohail Tanvir","S","PAK"],"10063":["Morné Morkel","B","SA"],"10064":["Abdur Razzak","P","BAN"],"10065":["Brett Geeves","P","AUS"],"10066":["Luke Pomersbach","B","AUS"],"10067":["Subramaniam Badrinath","B","IN"],"10068":["Ashish Nehra","B","IN"],"10069":["Sachin Tendulkar","B","IN"],"10070":["Rahul Dravid","B","IN"],"10071":["Sourav Ganguly","B","IN"],"10072":["Virender Sehwag","B","IN"],"10073":["Brad Hodge","B","AUS"],"10074":["Shaun Marsh","B","AUS"],"10075":["Pragyan Ojha","B","IN"],"10076":["Dwayne Smith","B","WI"],"10077":["Andrew Flintoff","A","ENG"],"10078":["Kevin Pietersen","B","ENG"],"10079":["JP Duminy","B","SA"],"10080":["Tyron Henderson","P","SA"],"10081":["Mashrafe Mortaza","P","BAN"],"10082":["Ravi Bopara","B","ENG"],"10083":["Shaun Tait","B","AUS"],"10084":["Owais Shah","B","ENG"],"10085":["Paul Collingwood","B","ENG"],"10086":["Jesse Ryder","B","NZ"],"10087":["Fidel Edwards","B","WI"],"10088":["Jerome Taylor","B","WI"],"10089":["Thilan Thushara","P","SL"],"10090":["Mohammad Ashraful","B","BAN"],"10091":["George Bailey","B","AUS"],"10092":["Ashok Dinda","B","IN"],"10093":["Shane Bond","P","NZ"],"10094":["Kemar Roach","P","WI"],"10095":["Wayne Parnell","B","SA"],"10096":["Damien Martyn","B","AUS"],"10097":["Justin Kemp","P","SA"],"10098":["Adam Voges","A","AUS"],"10099":["Thisara Perera","B","SL"],"10100":["Yusuf Abdulla","P","SA"],"10101":["Angelo Mathews","B","SL"],"10102":["Johan Botha","B","SA"],"10103":["Dan Christian","B","AUS"],"10104":["Abhishek Nayar","B","IN"],"10105":["Praveen Kumar","B","IN"],"10106":["Doug Bollinger","P","AUS"],"10107":["Venugopal Rao","B","IN"],"10108":["Dirk Nannes","B","AUS"],"10109":["Lakshmipathy Balaji","B","IN"],"10110":["Brad Haddin","B","AUS"],"10111":["Ryan Harris","P","AUS"],"10112":["Callum Ferguson","B","AUS"],"10113":["Manpreet Gony","B","IN"],"10114":["Tim Paine","B","AUS"],"10115":["Abhimanyu Mithun","B","IN"],"10116":["Sudeep Tyagi","B","IN"],"10117":["Steve Smith","B","AUS"],"10118":["Davy Jacobs","B","AUS"],"10119":["Ryan ten Doeschate","B","NED"],"10120":["Charl Langeveldt","P","SA"],"10121":["Clint McKay","B","AUS"],"10122":["Alfonso Thomas","P","SA"],"10123":["Ben Hilfenhaus","B","AUS"],"10124":["James Franklin","A","NZ"],"10125":["James Pattinson","P","AUS"],"10126":["Nathan McCullum","B","NZ"],"10127":["Nuwan Kulasekara","P","SL"],"10128":["Pankaj Singh","B","IN"],"10129":["Rusty Theron","B","SA"],"10130":["Andrew McDonald","P","AUS"],"10131":["Michael Lumb","B","ENG"],"10132":["Suraj Randiv","P","SL"],"10133":["Michael Klinger","B","AUS"],"10134":["Johan van der Wath","P","SA"],"10135":["Roelof van der Merwe","P","SA"],"10136":["Aiden Blizzard","B","AUS"],"10137":["John Hastings","B","AUS"],"10138":["Nathan Rimmington","P","AUS"],"10139":["Travis Birt","B","AUS"],"10140":["Azhar Mahmood","A","PAK"],"10141":["James Faulkner","B","AUS"],"10142":["Brad Hogg","B","AUS"],"10143":["Darren Bravo","B","WI"],"10144":["Robin Peterson","S","SA"],"10145":["Daniel Harris","B","AUS"],"10146":["Doug Bracewell","A","NZ"],"10147":["Kevon Cooper","B","WI"],"10148":["Marchant de Lange","B","SA"],"10149":["Ajantha Mendis","S","SL"],"10150":["Sachithra Senanayake","P","SL"],"10151":["Daren Sammy","B","WI"],"10152":["Michael Clarke","A","AUS"],"10153":["Ravi Rampaul","B","WI"],"10154":["Jeevan Mendis","A","SL"],"10155":["Ryan McLaren","P","SA"],"10156":["Kusal Perera","B","SL"],"10157":["Corey Anderson","B","NZ"],"10158":["Rahul Sharma","B","IN"],"10159":["Beuran Hendricks","P","SA"],"10160":["Rajat Bhatia","B","IN"],"10161":["Ishwar Pandey","B","IN"],"10162":["Laxmi Ratan Shukla","B","IN"],"10163":["Gurkeerat Singh","B","IN"],"10164":["Parvez Rasool","P","IN"],"10165":["Iqbal Abdulla","B","IN"],"10166":["Parvinder Awana","P","IN"],"10167":["Unmukt Chand","B","IN"],"10168":["Manvinder Bisla","B","IN"],"10169":["Nic Maddinson","B","AUS"],"10170":["Rahul Shukla","P","IN"],"10171":["Veer Pratap Singh","P","IN"],"10172":["Abu Nechim","P","IN"],"10173":["Dishant Yagnik","B","IN"],"10174":["Krishmar Santokie","P","WI"],"10175":["Mithun Manhas","B","IN"],"10176":["Prasanth Parameswaran","P","IN"],"10177":["Samuel Badree","B","WI"],"10178":["Vijay Zol","B","IN"],"10179":["Amit Paunikar","B","IN"],"10180":["Anirudha Srikkanth","B","IN"],"10181":["Ashish Reddy","P","IN"],"10182":["Ben Dunk","B","AUS"],"10183":["CM Gautam","B","IN"],"10184":["Debabrata Das","B","IN"],"10185":["Sachin Rana","B","IN"],"10186":["Shadab Jakati","B","IN"],"10187":["Vikramjeet Malik","B","IN"],"10188":["Baba Aparajith","B","IN"],"10189":["Karanveer Singh","P","IN"],"10190":["Manpreet Juneja","B","IN"],"10191":["Pawan Suyal","B","IN"],"10192":["Pravin Tambe","B","IN"],"10193":["Ronit More","P","IN"],"10194":["Sandeep Warrier","P","IN"],"10195":["Shivam Sharma","P","IN"],"10196":["Tanmay Mishra","P","IN"],"10197":["Yogesh Takawale","W","IN"],"10198":["Mitchell McClenaghan","B","NZ"],"10199":["Sreenath Aravind","P","IN"],"10200":["Lendl Simmons","B","WI"],"10201":["Gurinder Sandhu","P","AUS"],"10202":["Domnic Joseph","P","IN"],"10203":["Kyle Abbott","B","SA"],"10204":["Dinesh Salunkhe","P","IN"],"10205":["Eklavya Dwivedi","B","IN"],"10206":["KS Bharat","B","IN"],"10207":["Padmanabhan Prasanth","P","IN"],"10208":["Sumit Narwal","P","IN"],"10209":["Paras Dogra","B","IN"],"10210":["Scott Boland","P","AUS"],"10211":["Farhaan Behardien","B","SA"],"10212":["Peter Handscomb","B","AUS"],"10213":["Rajagopal Sathish","B","IN"],"10214":["Sarabjit Ladda","P","IN"],"10215":["Shivil Kaushik","P","IN"],"10216":["Tirumalasetti Suman","B","IN"],"10217":["Ankit Bawne","B","IN"],"10218":["Shubham Agarwal","P","IN"]};
const SEASONS = {"2008":{"mode":"mega","purse":2150,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","DCH"],"ret":{"MI":[[10069,45]],"RCB":[[10070,50]],"KKR":[[10071,80]],"DC":[[10072,175]],"PBKS":[[67,55]]},"pool":[47,10001,10002,9,10003,10004,10005,10006,75,175,84,82,29,10007,6,10008,10009,10010,44,10011,10012,10013,58,10014,10015,10016,10017,10018,10019,37,10020,10021,10022,10023,66,10024,10025,10026,10027,10028,52,10029,10030,10031,10032,10033,171,10034,115,51,127,10035,10036,10037,10038,10039,10040,10041,10042,10043,10044,10045,10046,10047,10048,10049,10050,10051,10052,10053,10054,62,10055,10056,10057,10058,10059,10060,10061,10062,10063,10064,10065,10066],"pl":[[47,80,170,645,""],[10001,82,110,580,""],[10002,90,110,420,""],[9,73,65,410,""],[10003,86,85,400,""],[10004,76,130,385,""],[10005,70,95,385,""],[10006,76,85,375,""],[75,79,110,365,""],[175,74,110,345,""],[84,72,85,345,""],[82,81,65,320,""],[29,80,95,310,""],[10007,80,130,300,""],[6,84,75,300,""],[10008,83,110,300,""],[10009,85,95,290,""],[10010,73,85,290,""],[44,73,45,290,""],[10011,70,55,290,""],[10012,76,95,290,""],[10013,72,95,280,""],[58,83,55,280,""],[10014,76,110,270,""],[10015,75,45,270,""],[10016,80,85,270,""],[10017,77,110,260,""],[10018,69,110,245,""],[10019,86,85,235,""],[37,77,85,225,""],[10020,79,110,215,""],[10021,72,45,215,""],[10022,72,130,215,""],[10023,75,110,205,""],[66,91,45,205,""],[10024,77,85,195,""],[10025,80,195,195,""],[10026,78,85,195,""],[10027,72,85,185,""],[10028,80,110,185,""],[52,78,55,170,""],[10029,70,145,170,""],[10030,86,95,160,""],[10031,72,65,160,""],[10032,74,85,150,""],[10033,82,150,150,""],[171,65,85,150,""],[10034,70,150,150,""],[115,79,65,140,""],[51,69,65,140,""],[127,77,85,130,""],[10035,72,20,130,""],[10036,77,45,120,""],[10037,80,110,110,""],[10038,86,110,110,""],[10039,73,65,110,""],[10040,88,65,95,""],[10041,72,45,95,""],[10042,72,95,95,""],[10043,74,95,95,""],[10044,79,85,85,""],[10045,82,85,85,""],[10046,73,85,85,""],[10047,80,85,85,""],[10048,71,75,75,""],[10049,73,65,75,""],[10050,81,65,65,""],[10051,75,65,65,""],[10052,82,65,65,""],[10053,72,65,65,""],[10054,73,20,55,""],[62,93,20,55,""],[10055,74,55,55,""],[10056,73,45,45,""],[10057,74,45,45,""],[10058,79,20,45,""],[10059,71,20,45,""],[10060,79,20,45,""],[10061,73,20,45,""],[10062,93,20,45,""],[10063,57,20,25,""],[10064,74,20,20,""],[10065,72,20,20,""],[10066,77,20,20,""],[67,76,30,0,""],[10069,74,30,0,""],[10070,75,30,0,""],[10071,79,30,0,""],[10072,87,30,0,""]]},"2009":{"mode":"mini","purse":1500,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","DCH"],"ret":{"CSK":[[10030,350],[10017,235],[58,235],[170,110],[47,110],[10009,70],[10067,55],[203,30],[51,25],[10034,20],[10038,20]],"MI":[[171,170],[75,130],[101,110],[10069,110],[10026,80],[105,45],[10002,40],[10019,20]],"RCB":[[10020,215],[10070,85],[10024,80],[115,70],[20,60],[10005,45],[84,25]],"KKR":[[10073,130],[175,110],[10015,80],[9,60],[22,55],[6,40],[10092,25],[10071,25]],"DC":[[127,250],[10068,185],[37,85],[188,80],[10072,80],[56,45],[29,30]],"RR":[[66,145],[10060,145],[54,110],[10025,110],[10037,25],[62,20]],"PBKS":[[10023,130],[67,120],[10004,95],[10008,85],[52,70],[10074,20]],"DCH":[[10001,215],[10007,200],[10006,170],[10075,130],[82,130],[10018,60],[10031,35],[10021,20]]},"pool":[10077,10078,10079,10080,10081,10082,10083,10084,10085,10086,10087,10088,10089,10076,10090,10091],"pl":[[10077,74,445,730,""],[10078,78,635,730,""],[10079,85,140,445,""],[10080,74,45,305,""],[10081,72,25,280,""],[10082,77,70,210,""],[10083,68,120,175,""],[10084,65,70,130,""],[10085,65,120,130,""],[10086,74,45,75,""],[10087,75,70,70,""],[10088,61,70,70,""],[10089,76,45,65,""],[10076,81,45,45,"MI"],[10090,74,35,35,""],[10091,72,25,25,""],[6,72,30,0,"KKR"],[9,75,30,0,"KKR"],[10001,87,30,0,"DCH"],[10002,72,30,0,"MI"],[20,75,30,0,"RCB"],[10005,73,30,0,"RCB"],[22,74,30,0,"KKR"],[10004,79,30,0,"PBKS"],[10008,78,30,0,"PBKS"],[10009,76,30,0,"CSK"],[10007,86,30,0,"DCH"],[10006,84,30,0,"DCH"],[29,71,30,0,"DC"],[10015,77,30,0,"KKR"],[10017,88,30,0,"CSK"],[10018,75,30,0,"DCH"],[10019,60,30,0,"MI"],[10020,87,30,0,"RCB"],[37,78,30,0,"DC"],[10021,60,30,0,"RCB"],[10023,81,30,0,"PBKS"],[10024,77,30,0,"RCB"],[10025,80,30,0,"RR"],[170,80,30,0,""],[171,84,30,0,""],[10026,77,30,0,"RCB"],[10030,93,30,0,"CSK"],[47,80,30,0,"CSK"],[175,80,30,0,""],[10031,72,30,0,"DCH"],[10034,60,30,0,"CSK"],[51,70,30,0,"CSK"],[52,76,30,0,"PBKS"],[10037,69,30,0,"RR"],[10038,60,30,0,"CSK"],[54,80,30,0,"RR"],[56,73,30,0,"DC"],[58,88,30,0,"CSK"],[188,77,30,0,""],[62,60,30,0,"RR"],[66,82,30,0,"RR"],[67,80,30,0,"PBKS"],[203,71,30,0,""],[75,81,30,0,"MI"],[10060,82,30,0,"RCB"],[82,81,30,0,"DCH"],[10067,74,30,0,"CSK"],[84,69,30,0,"MI"],[10069,80,30,0,"MI"],[10070,78,30,0,"RCB"],[10071,69,30,0,"KKR"],[10068,85,30,0,"MI"],[10073,81,30,0,"KKR"],[10072,77,30,0,"DC"],[10074,60,30,0,"PBKS"],[10075,81,30,0,"DCH"],[101,80,30,0,"MI"],[105,73,30,0,"MI"],[10092,70,30,0,"KKR"],[115,76,30,0,"RCB"],[127,89,30,0,"DC"]]},"2010":{"mode":"mini","purse":1500,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","DCH"],"ret":{"CSK":[[58,215],[170,200],[203,170],[47,120],[10017,120],[10038,85],[10009,70],[10030,45],[10067,40],[10034,20]],"MI":[[10069,235],[171,185],[75,170],[231,95],[10076,80],[10002,60],[101,35],[105,20]],"RCB":[[10005,170],[10020,170],[115,130],[84,130],[10026,85],[20,80],[10024,60],[10070,55],[119,25]],"KKR":[[175,130],[10071,85],[266,80],[10092,80],[22,55],[10015,45],[6,45],[9,30],[10004,25]],"DC":[[10072,120],[29,120],[188,110],[10068,110],[127,55],[37,55],[250,45],[56,25]],"RR":[[62,200],[66,155],[10025,80],[10073,60],[10060,55],[10037,40]],"PBKS":[[10023,145],[10074,120],[52,95],[10008,85],[67,45]],"DCH":[[10001,215],[10075,130],[82,85],[10006,45],[10021,45],[10007,45],[10018,40],[10031,35],[51,25]]},"pool":[244,10093,10094,10095,10011,237,10096,10097,10098,10099,10100],"pl":[[244,86,90,345,""],[10093,78,45,345,""],[10094,72,45,330,""],[10095,70,90,280,""],[10011,72,45,115,""],[237,73,90,100,""],[10096,74,45,45,""],[10097,74,45,45,""],[10098,78,25,25,""],[10099,73,25,25,""],[10100,75,25,25,"PBKS"],[6,73,30,0,"KKR"],[9,71,30,0,"KKR"],[266,77,30,0,""],[10001,87,30,0,"DCH"],[10002,75,30,0,"MI"],[20,77,30,0,"RCB"],[10005,84,30,0,"RCB"],[22,74,30,0,"KKR"],[10004,70,30,0,"PBKS"],[10008,78,30,0,"PBKS"],[10009,76,30,0,"CSK"],[10006,73,30,0,"DCH"],[10007,73,30,0,"DCH"],[29,80,30,0,"DC"],[10015,73,30,0,"KKR"],[10017,80,30,0,"CSK"],[10018,72,30,0,"DCH"],[10020,84,30,0,"RCB"],[37,74,30,0,"DC"],[10021,73,30,0,""],[10023,82,30,0,"PBKS"],[10024,75,30,0,"RCB"],[10025,77,30,0,"RR"],[170,86,30,0,"CSK"],[171,85,30,0,"MI"],[10026,78,30,0,"MI"],[10030,73,30,0,"CSK"],[47,80,30,0,"CSK"],[175,81,30,0,"KKR"],[10031,72,30,0,"DCH"],[10034,60,30,0,""],[51,69,30,0,"CSK"],[52,79,30,0,"PBKS"],[10037,72,30,0,"RR"],[10038,78,30,0,""],[56,69,30,0,"MI"],[58,87,30,0,"CSK"],[188,80,30,0,"DC"],[62,86,30,0,""],[66,83,30,0,"RR"],[67,73,30,0,"PBKS"],[203,84,30,0,"CSK"],[75,84,30,0,"MI"],[10060,74,30,0,"RCB"],[82,78,30,0,"DCH"],[10067,72,30,0,"CSK"],[84,81,30,0,"RCB"],[10069,88,30,0,"MI"],[10070,74,30,0,"RCB"],[10071,78,30,0,"KKR"],[10072,80,30,0,"DC"],[10068,80,30,0,"DC"],[10073,75,30,0,"KKR"],[10074,80,30,0,""],[10076,77,30,0,"DCH"],[10075,81,30,0,"DCH"],[101,72,30,0,"MI"],[231,79,30,0,""],[105,60,30,0,"MI"],[10092,77,30,0,"KKR"],[115,81,30,0,"RCB"],[119,69,30,0,"RCB"],[250,73,30,0,""],[127,74,30,0,"DC"]]},"2011":{"mode":"mega","purse":4050,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","DCH","KTK","PWI"],"ret":{"CSK":[[47,185],[58,95],[203,85],[10009,70]],"MI":[[171,350],[75,130],[10069,85],[244,45]],"RCB":[[175,350],[20,155],[119,45]],"DC":[[10072,350]],"RR":[[62,200],[10025,170],[105,45],[277,40]],"PWI":[[317,85],[10071,40]]},"pool":[29,84,66,82,10003,67,107,10023,10015,115,127,10021,10005,10017,10060,10101,10102,54,10007,10103,37,52,10016,10026,10001,10068,170,10104,10105,10067,188,250,225,10106,10008,10036,10107,10108,10078,10039,10014,10037,10109,10075,10006,10070,6,44,10063,81,9,10073,10038,301,10004,10027,10074,10031,10092,237,10035,10110,10111,276,146,10112,10079,10083,56,10113,269,51,204,10114,10115,266,10085,10116,10032,101,10084,10048,10117,10118,10049,10095,10086,10041,10119,10120,10011,312,10121,10122,10123,316,10058,10124,10125,10088,302,10126,10127,22,10128,10129,10130,10131,10132,10099,10133,10091,10134,10066,179,10135,10136,365,10137,10138,411,10139],"pl":[[29,77,90,1080,"DC"],[84,74,90,945,"RCB"],[66,88,135,945,"RR"],[82,78,90,900,"DCH"],[10003,76,90,855,"PBKS"],[67,84,180,810,"PBKS"],[107,72,45,720,"MI"],[10023,74,180,675,"PBKS"],[10015,72,90,630,"KKR"],[115,83,90,540,"RCB"],[127,80,180,495,"DC"],[10021,72,135,495,"RCB"],[10005,78,135,495,"RCB"],[10017,74,135,495,"CSK"],[10060,75,180,450,"RCB"],[10101,73,90,430,"KKR"],[10102,82,90,430,""],[54,80,45,430,""],[10007,78,180,405,"DCH"],[10103,74,20,405,""],[37,76,90,405,"DC"],[52,80,45,405,"PBKS"],[10016,76,90,405,"PBKS"],[10026,74,135,405,"MI"],[10001,74,135,380,"DCH"],[10068,72,90,380,"DC"],[170,87,45,380,"CSK"],[10104,70,20,360,"MI"],[10105,73,90,360,"RCB"],[10067,81,45,360,"CSK"],[188,76,90,340,"DC"],[250,71,20,340,"DC"],[225,72,45,315,"KKR"],[10106,84,90,315,"CSK"],[10008,76,135,315,"PBKS"],[10036,88,45,315,"RR"],[10107,76,45,315,"DCH"],[10108,75,90,290,"DC"],[10078,70,180,290,"RCB"],[10039,72,180,290,"DC"],[10014,80,180,250,"DC"],[10037,72,180,225,"RR"],[10109,74,45,225,"CSK"],[10075,76,90,225,"DCH"],[10006,77,90,225,"DCH"],[10070,72,180,225,"RCB"],[6,79,180,215,"KKR"],[44,78,45,215,"KKR"],[10063,77,45,215,"RR"],[81,76,45,215,"RCB"],[9,79,90,200,"KKR"],[10073,80,90,190,"KKR"],[10038,84,90,190,"CSK"],[301,80,90,190,""],[10004,70,180,180,"PBKS"],[10027,71,90,180,"KKR"],[10074,87,180,180,"PBKS"],[10031,72,135,180,"DCH"],[10092,72,45,170,"KKR"],[237,72,90,160,"RCB"],[10035,78,90,160,""],[10110,75,90,145,""],[10111,77,90,145,"DCH"],[276,72,45,135,"RR"],[146,87,45,135,"DC"],[10112,72,90,135,""],[10079,74,90,135,"MI"],[10083,74,135,135,"RR"],[56,79,45,135,"MI"],[10113,72,20,130,"CSK"],[269,81,45,130,"DCH"],[51,71,45,130,"CSK"],[204,69,45,120,"RR"],[10114,72,45,120,""],[10115,69,45,115,"RCB"],[266,73,20,110,"KKR"],[10085,63,90,110,"DC"],[10116,63,20,110,"CSK"],[10032,72,45,95,"KKR"],[101,76,90,90,"MI"],[10084,75,90,90,"KKR"],[10048,74,45,90,""],[10117,62,90,90,""],[10118,71,20,85,""],[10049,72,45,80,"PBKS"],[10095,78,45,70,""],[10086,76,45,70,""],[10041,72,45,70,"CSK"],[10119,77,20,70,""],[10120,80,45,65,"KKR"],[10011,72,45,60,"PBKS"],[312,61,20,55,""],[10121,61,45,50,""],[10122,75,20,45,""],[10123,59,45,45,""],[316,72,45,45,""],[10058,59,45,45,"RR"],[10124,76,45,45,""],[10125,59,45,45,""],[10088,75,45,45,""],[302,72,45,45,""],[10126,74,45,45,""],[10127,77,45,45,""],[22,78,45,45,"KKR"],[10128,72,20,45,"RCB"],[10129,59,20,40,"PBKS"],[10130,75,20,35,"DC"],[10131,76,20,35,"RR"],[10132,72,20,35,""],[10099,73,20,35,"CSK"],[10133,72,20,35,""],[10091,56,20,20,"CSK"],[10134,72,20,20,""],[10066,74,20,20,""],[179,56,20,20,"DC"],[10135,78,20,20,"RCB"],[10136,74,20,20,""],[365,56,20,20,""],[10137,56,20,20,""],[10138,74,20,20,""],[411,56,20,20,""],[10139,74,20,20,""],[10025,84,30,0,"RR"],[105,73,30,0,""],[203,78,30,0,"CSK"],[171,93,30,0,"MI"],[75,81,30,0,"MI"],[10071,72,30,0,"KKR"],[47,85,30,0,"CSK"],[175,93,30,0,"KKR"],[244,73,30,0,"MI"],[10069,78,30,0,"MI"],[20,83,30,0,"RCB"],[119,73,30,0,"RCB"],[10072,93,30,0,"DC"],[10009,76,30,0,"CSK"],[58,79,30,0,"CSK"],[277,72,30,0,"MI"],[317,78,30,0,""],[62,86,30,0,"RR"]]},"2012":{"mode":"mini","purse":1500,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","DCH","PWI"],"ret":{"CSK":[[312,170],[101,155],[10076,155],[170,110],[10038,110],[58,85],[47,70],[10009,60],[203,60],[22,45],[10067,45]],"MI":[[171,290],[244,130],[231,120],[334,85],[82,85],[75,55],[10069,40],[37,30]],"RCB":[[175,350],[127,215],[10026,110],[266,45],[119,40],[20,40]],"KKR":[[29,235],[301,215],[10005,95],[10004,55],[66,45]],"DC":[[10072,250],[188,185],[250,145],[330,80]],"RR":[[62,330],[105,145],[10070,55],[277,45]],"PBKS":[[10015,120],[10007,95],[52,95],[10074,85],[349,60]],"DCH":[[115,350],[56,145],[10075,70],[10008,40],[9,20],[10031,20]],"PWI":[[10021,170],[10117,120],[317,80],[10092,80],[10101,70],[276,55],[84,55],[10060,40],[10068,40],[10071,25],[67,20],[269,20]]},"pool":[54,10023,81,6,341,51,10099,10006,10073,363,10016,370,10017,10140,10141,10142,10049,10143,10144,10145,10146,10018,10147,10148],"pl":[[54,78,55,1060,"KTK"],[10023,74,160,740,"KTK"],[81,79,55,530,"KTK"],[6,70,210,475,"KTK"],[341,93,25,370,""],[51,70,105,345,"KTK"],[10099,73,25,345,"KTK"],[10006,75,105,320,"KTK"],[10073,80,105,250,"KTK"],[363,75,25,240,""],[10016,67,210,210,"KTK"],[370,66,160,160,""],[10017,83,105,115,"KTK"],[10140,85,55,105,""],[10141,76,55,100,"PWI"],[10142,79,55,95,""],[10049,72,55,85,"KTK"],[10143,60,55,55,""],[10144,74,55,55,""],[10145,75,25,35,""],[10146,77,25,25,""],[10018,72,25,25,""],[10147,81,25,25,""],[10148,73,25,25,""],[10117,80,30,0,""],[9,60,30,0,"DCH"],[266,73,30,0,"KKR"],[269,60,30,0,"PWI"],[20,72,30,0,"RCB"],[10005,79,30,0,"KKR"],[22,73,30,0,"CSK"],[10004,74,30,0,"KKR"],[277,73,30,0,"RR"],[10009,75,30,0,"CSK"],[10007,79,30,0,"PBKS"],[10008,72,30,0,"DCH"],[276,74,30,0,"DC"],[29,88,30,0,"KKR"],[10015,80,30,0,"PBKS"],[37,71,30,0,"PBKS"],[10021,84,30,0,"DCH"],[170,80,30,0,"CSK"],[171,90,30,0,"MI"],[10026,80,30,0,"RCB"],[301,87,30,0,"KKR"],[47,76,30,0,"CSK"],[175,93,30,0,"RCB"],[10031,60,30,0,"KTK"],[52,79,30,0,"PBKS"],[10038,80,30,0,"CSK"],[312,84,30,0,"CSK"],[56,82,30,0,"DCH"],[58,78,30,0,"CSK"],[188,85,30,0,"DC"],[317,77,30,0,"PWI"],[62,92,30,0,"RR"],[66,73,30,0,"KKR"],[67,60,30,0,"PWI"],[330,77,30,0,""],[203,75,30,0,"CSK"],[75,74,30,0,"MI"],[10060,72,30,0,"RR"],[334,78,30,0,""],[82,78,30,0,"MI"],[10067,73,30,0,"CSK"],[84,74,30,0,"PWI"],[10069,72,30,0,"MI"],[10070,74,30,0,"RR"],[10068,72,30,0,""],[10072,89,30,0,"DC"],[10071,70,30,0,"PWI"],[10074,78,30,0,"PBKS"],[10075,76,30,0,"DCH"],[10076,83,30,0,""],[349,75,30,0,""],[101,83,30,0,"CSK"],[231,80,30,0,"MI"],[105,82,30,0,"RR"],[10092,77,30,0,"DC"],[115,93,30,0,"DCH"],[244,81,30,0,"MI"],[10101,76,30,0,""],[119,72,30,0,"PWI"],[250,82,30,0,"DC"],[127,87,30,0,"RCB"]]},"2013":{"mode":"mini","purse":2000,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","SRH","PWI"],"ret":{"CSK":[[10038,350],[47,270],[58,200],[383,170],[101,130],[10076,130],[54,110],[10009,80],[170,80],[22,55],[10067,40],[10068,40],[203,25],[312,20]],"MI":[[75,185],[244,155],[82,130],[368,120],[171,120],[391,85],[37,85],[10075,70],[10069,60],[231,45],[334,20]],"RCB":[[175,350],[20,250],[127,170],[10026,85],[119,55],[10017,45],[369,40],[10021,25]],"KKR":[[341,350],[10005,95],[66,85],[29,85],[6,70],[10004,60],[377,40],[301,20]],"DC":[[188,120],[363,80],[10072,70],[250,35],[10023,30]],"RR":[[62,305],[10073,110],[277,80],[105,70],[386,70],[10070,55]],"PBKS":[[349,305],[10074,120],[10007,70],[52,55],[10015,45]],"SRH":[[115,200],[56,95],[9,70],[10008,25]],"PWI":[[276,120],[317,110],[10117,110],[269,70],[67,55],[84,55],[10101,55],[10060,40],[10092,35]]},"pool":[330,10149,395,10104,10099,380,10150,10108,266,10113,10102,403,10151,10141,10152,10006,10029,10066,179,10153,10086,10087,10128,10121,10103,10126,10116,10010,10154,10155,513,373,389,10156,388],"pl":[[330,76,110,550,"DC"],[10149,74,30,400,""],[395,74,55,385,""],[10104,72,55,370,"PBKS"],[10099,80,30,370,"MI"],[380,74,20,345,""],[10150,79,30,345,""],[10108,73,110,330,""],[266,77,55,290,"KKR"],[10113,73,110,275,"DCH"],[10102,75,165,250,"RR"],[403,79,55,250,""],[10151,80,55,235,""],[10141,91,55,220,"PBKS"],[10152,67,220,220,"PWI"],[10006,72,55,220,"MI"],[10029,69,220,220,""],[10066,73,30,165,"RCB"],[179,77,55,165,""],[10153,80,30,160,""],[10086,64,55,145,"PWI"],[10087,64,55,115,""],[10128,63,30,80,"RR"],[10121,61,55,55,"MI"],[10103,72,55,55,"DCH"],[10126,61,55,55,""],[10116,61,55,55,""],[10010,73,30,30,""],[10154,74,30,30,""],[10155,72,30,30,""],[513,56,20,20,""],[373,72,20,20,""],[389,72,20,20,""],[10156,74,20,20,""],[388,74,20,20,""],[386,76,30,0,""],[10117,80,30,0,"PWI"],[6,76,30,0,"KKR"],[391,78,30,0,""],[9,76,30,0,""],[269,76,30,0,""],[20,89,30,0,"RCB"],[10005,79,30,0,"KKR"],[22,74,30,0,"CSK"],[10004,75,30,0,"KKR"],[277,77,30,0,"RR"],[10009,77,30,0,"CSK"],[10007,76,30,0,"PBKS"],[10008,69,30,0,"DCH"],[276,80,30,0,"DC"],[29,78,30,0,"KKR"],[10015,73,30,0,"PBKS"],[10017,73,30,0,"RCB"],[37,78,30,0,"MI"],[10021,70,30,0,"DCH"],[10023,71,30,0,"DC"],[84,74,30,0,"PWI"],[170,77,30,0,"CSK"],[171,80,30,0,"MI"],[10026,78,30,0,"RCB"],[301,60,30,0,"KKR"],[47,90,30,0,"CSK"],[175,93,30,0,"RCB"],[52,74,30,0,"PBKS"],[10038,93,30,0,"CSK"],[54,80,30,0,"CSK"],[312,60,30,0,"CSK"],[56,79,30,0,"DCH"],[58,86,30,0,"CSK"],[188,80,30,0,"DC"],[317,80,30,0,"PWI"],[62,91,30,0,"RR"],[66,78,30,0,"KKR"],[67,74,30,0,""],[203,70,30,0,"CSK"],[75,85,30,0,"MI"],[10060,72,30,0,"DC"],[334,60,30,0,"MI"],[82,81,30,0,"MI"],[10067,72,30,0,"CSK"],[10068,72,30,0,"PWI"],[10069,75,30,0,"MI"],[341,93,30,0,"KKR"],[10070,74,30,0,"RR"],[10072,76,30,0,"DC"],[10073,80,30,0,"RR"],[10074,80,30,0,"PBKS"],[10075,76,30,0,"MI"],[10076,81,30,0,"MI"],[349,91,30,0,"PBKS"],[101,81,30,0,"CSK"],[231,73,30,0,"MI"],[105,76,30,0,"RR"],[363,77,30,0,"DC"],[10092,72,30,0,"PWI"],[368,80,30,0,""],[369,72,30,0,""],[115,86,30,0,"DCH"],[244,83,30,0,"MI"],[10101,74,30,0,"PWI"],[119,74,30,0,"PWI"],[377,72,30,0,""],[250,72,30,0,"DC"],[127,84,30,0,"RCB"],[383,84,30,0,""]]},"2014":{"mode":"mega","purse":6000,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","SRH"],"ret":{"CSK":[[58,335],[54,310],[47,240],[170,215],[101,160]],"MI":[[171,455],[10200,335],[75,260],[82,125],[231,125]],"RCB":[[127,365],[20,85],[277,65],[175,65],[10199,30]],"KKR":[[341,525],[29,55]],"DC":[[414,160],[10023,30],[10101,30]],"RR":[[105,140],[62,100],[386,85]],"PBKS":[[349,215]],"SRH":[[115,175],[56,75],[10008,30]]},"pool":[67,37,10078,370,330,188,10005,10038,407,203,84,146,312,10157,10076,317,9,377,403,52,276,10117,185,10151,388,6,10091,10075,66,10072,379,266,44,10063,301,81,51,250,10026,10009,10073,10003,10079,10074,22,10068,257,383,10060,307,225,10158,10159,10109,119,10160,230,285,10099,10092,10161,10162,365,10163,368,280,74,10104,10123,406,381,395,179,10027,10017,422,10119,10095,10164,599,10153,402,296,418,256,404,389,369,107,334,10165,10166,10167,363,10168,10107,10137,576,204,10169,382,427,339,452,10170,10171,10172,10173,10147,10174,10148,501,10175,10176,10177,10178,10179,10180,186,10181,10182,10183,10184,10185,10186,439,10187,336,10188,437,10189,10190,556,351,10191,10192,412,517,10193,10194,10195,421,10196,417,10197,391],"pl":[[67,80,200,1400,"PWI"],[37,73,200,1250,"MI"],[10078,76,200,900,""],[370,78,200,650,"MI"],[330,93,100,600,"MI"],[188,86,150,550,"DC"],[10005,76,200,550,"KKR"],[10038,77,200,500,"CSK"],[407,81,200,500,""],[203,69,200,500,"CSK"],[84,88,200,500,"PWI"],[146,72,200,475,"SRH"],[312,76,150,475,""],[10157,78,100,450,""],[10076,84,150,450,"MI"],[317,91,150,425,"PWI"],[9,72,150,425,"SRH"],[377,71,100,425,"KKR"],[403,79,100,425,"MI"],[52,80,50,425,"PBKS"],[276,72,100,400,"PWI"],[10117,76,200,400,"PWI"],[185,80,30,375,"SRH"],[10151,71,100,350,"SRH"],[388,72,100,350,"SRH"],[6,73,200,325,"KKR"],[10091,73,200,325,""],[10075,71,200,325,"MI"],[66,80,200,325,"KKR"],[10072,78,200,320,"DC"],[379,79,20,300,"MI"],[266,74,100,280,"RCB"],[44,73,200,280,"KKR"],[10063,77,150,280,"DC"],[301,83,100,280,""],[81,72,150,280,"RCB"],[51,71,100,275,"SRH"],[250,79,100,260,"DC"],[10026,79,100,260,"RCB"],[10009,75,150,240,"CSK"],[10073,77,200,240,"RR"],[10003,72,150,240,"DC"],[10079,81,100,220,""],[10074,84,200,220,"PBKS"],[22,80,100,220,"CSK"],[10068,78,200,200,"DC"],[257,74,30,200,"DC"],[383,81,100,200,"CSK"],[10060,74,200,200,"PWI"],[307,80,150,200,""],[225,71,150,190,"RCB"],[10158,75,50,190,"PWI"],[10159,72,30,180,""],[10109,76,50,180,"KKR"],[119,74,20,170,"PWI"],[10160,78,30,170,"KKR"],[230,73,20,160,"MI"],[285,71,20,160,"RCB"],[10099,68,50,160,"SRH"],[10092,71,100,150,"PWI"],[10161,72,20,150,"PWI"],[10162,72,50,150,"KKR"],[365,81,50,130,""],[10163,67,20,130,"PBKS"],[368,73,20,120,"MI"],[280,71,50,120,""],[74,74,30,110,"MI"],[10104,71,30,100,"PWI"],[10123,77,100,100,""],[406,72,30,100,""],[381,72,20,100,"RCB"],[395,77,100,100,"PWI"],[179,74,100,100,"RCB"],[10027,72,100,100,"RCB"],[10017,75,100,100,"RCB"],[422,77,100,100,""],[10119,74,100,100,"KKR"],[10095,75,100,100,"PWI"],[10164,71,20,95,"PWI"],[599,65,20,90,""],[10153,77,50,90,"RCB"],[402,87,30,85,"PBKS"],[296,73,30,85,"DC"],[418,74,50,80,""],[256,72,30,80,"PBKS"],[404,85,20,75,"MI"],[389,76,50,75,"CSK"],[369,79,20,75,"RCB"],[107,64,50,70,"RCB"],[334,77,20,70,""],[10165,74,30,65,"KKR"],[10166,72,50,65,"PBKS"],[10167,72,30,65,"DC"],[363,80,50,60,"DC"],[10168,72,30,60,"KKR"],[10107,73,30,55,"DC"],[10137,76,50,50,""],[576,62,50,50,""],[204,75,50,50,"DC"],[10169,73,50,50,""],[382,71,20,45,"DC"],[427,62,20,40,""],[339,76,30,40,""],[452,62,20,40,""],[10170,72,20,40,"RR"],[10171,62,20,40,""],[10172,72,30,30,"MI"],[10173,73,30,30,"RR"],[10147,78,30,30,"RR"],[10174,74,30,30,""],[10148,72,30,30,""],[501,60,30,30,""],[10175,73,30,30,"PWI"],[10176,60,30,30,""],[10177,73,30,30,"RR"],[10178,74,30,30,""],[10179,56,20,20,""],[10180,74,20,20,"CSK"],[186,56,20,20,""],[10181,56,20,20,"SRH"],[10182,73,20,20,""],[10183,70,20,20,"DC"],[10184,56,20,20,"KKR"],[10185,73,20,20,""],[10186,72,20,20,""],[439,56,20,20,""],[10187,72,20,20,"RR"],[336,77,20,20,"SRH"],[10188,56,20,20,""],[437,56,20,20,""],[10189,76,20,20,""],[10190,56,20,20,"DC"],[556,56,20,20,""],[351,72,20,20,"DC"],[10191,72,20,20,"MI"],[10192,83,20,20,"RR"],[412,75,20,20,""],[517,56,20,20,""],[10193,56,20,20,""],[10194,56,20,20,""],[10195,74,20,20,""],[421,76,20,20,""],[10196,56,20,20,""],[417,73,20,20,""],[10197,71,20,20,""],[391,80,20,20,"MI"],[386,73,30,0,"RR"],[20,73,30,0,"RCB"],[277,72,30,0,"RR"],[10008,60,30,0,"SRH"],[29,71,30,0,"KKR"],[414,78,30,0,""],[10023,60,30,0,"DC"],[170,80,30,0,"CSK"],[171,89,30,0,"MI"],[47,81,30,0,"CSK"],[175,72,30,0,"RCB"],[54,84,30,0,"CSK"],[56,72,30,0,"SRH"],[58,85,30,0,"CSK"],[62,74,30,0,"RR"],[75,82,30,0,"MI"],[82,76,30,0,"MI"],[341,90,30,0,"KKR"],[10199,60,30,0,""],[10200,85,30,0,""],[349,80,30,0,"PBKS"],[101,78,30,0,"CSK"],[231,76,30,0,"MI"],[105,77,30,0,"RR"],[115,79,30,0,"SRH"],[10101,60,30,0,"PWI"],[127,86,30,0,"RCB"]]},"2015":{"mode":"mini","purse":4500,"minSquad":11,"teams":["CSK","MI","RCB","KKR","DC","RR","PBKS","SRH"],"ret":{"CSK":[[10068,490],[101,310],[6,285],[170,215],[54,140],[312,125],[58,125],[47,85]],"MI":[[171,490],[75,335],[244,310],[82,240],[10200,215],[231,160],[368,100],[51,100]],"RCB":[[127,635],[407,455],[175,425],[391,240],[20,195],[10199,175],[277,75]],"KKR":[[363,595],[341,195],[66,175],[52,160],[250,140],[301,125],[84,110],[334,85],[29,75],[119,65],[365,30],[452,30]],"DC":[[414,140],[377,30]],"RR":[[105,335],[62,260],[10117,140],[369,65],[386,65]],"PBKS":[[404,240],[349,160],[383,85],[10072,75],[22,65],[330,65]],"SRH":[[188,635],[317,260],[115,110],[56,75],[9,40],[10008,30]]},"pool":[67,37,10101,10026,431,146,276,203,10151,433,426,428,10105,10078,10201,237,10003,10038,380,266,10082,430,10202,450,429,10142,406,10075,436,10115,10136,10009,10203,10162,10198,459,10158,10129,10067,448,488,10183,499,442,10204,10205,371,434,432,599,10206,471,10207,449,382,552,10208],"pl":[[67,72,200,1600,"RCB"],[37,73,200,1050,"DC"],[10101,75,150,750,""],[10026,81,100,400,"MI"],[431,77,50,380,""],[146,76,20,350,"SRH"],[276,72,100,320,"SRH"],[203,72,50,300,"DC"],[10151,74,100,280,"SRH"],[433,78,30,280,""],[426,78,20,260,""],[428,72,20,240,""],[10105,70,50,220,"MI"],[10078,71,200,200,"DC"],[10201,74,30,170,""],[237,75,150,150,""],[10003,70,150,150,"SRH"],[10038,77,150,150,"MI"],[380,81,50,140,""],[266,72,50,110,"DC"],[10082,76,100,100,""],[430,72,50,100,""],[10202,74,20,75,""],[450,68,30,70,""],[429,74,50,60,""],[10142,78,50,50,""],[406,66,30,50,"DC"],[10075,75,50,50,"MI"],[436,74,20,50,""],[10115,62,30,30,""],[10136,62,30,30,""],[10009,77,30,30,"RCB"],[10203,62,30,30,""],[10162,62,30,30,"DC"],[10198,82,30,30,""],[459,62,20,30,""],[10158,62,30,30,"DC"],[10129,76,30,30,""],[10067,62,30,30,""],[448,62,20,25,""],[488,56,20,20,""],[10183,72,20,20,"MI"],[499,56,20,20,""],[442,70,20,20,""],[10204,56,20,20,""],[10205,56,20,20,""],[371,72,20,20,""],[434,76,20,20,""],[432,74,20,20,""],[599,56,20,20,""],[10206,56,20,20,""],[471,56,20,20,""],[10207,56,20,20,""],[449,56,20,20,""],[382,56,20,20,"DC"],[552,56,20,20,""],[10208,56,20,20,""],[386,72,30,0,"RR"],[10117,77,30,0,"RR"],[6,83,30,0,"CSK"],[391,81,30,0,"RCB"],[383,73,30,0,"CSK"],[9,69,30,0,"SRH"],[20,80,30,0,"RCB"],[277,72,30,0,"RR"],[404,81,30,0,"PBKS"],[407,89,30,0,"RCB"],[22,72,30,0,"PBKS"],[10008,60,30,0,""],[29,72,30,0,"KKR"],[414,77,30,0,"DC"],[170,80,30,0,"CSK"],[171,90,30,0,"MI"],[301,76,30,0,"KKR"],[47,73,30,0,"CSK"],[175,88,30,0,"RCB"],[51,74,30,0,"RCB"],[52,78,30,0,"KKR"],[54,77,30,0,"CSK"],[312,76,30,0,"CSK"],[56,72,30,0,"SRH"],[58,76,30,0,"CSK"],[188,93,30,0,"SRH"],[317,82,30,0,"SRH"],[62,82,30,0,"RR"],[66,79,30,0,"KKR"],[452,60,30,0,""],[330,72,30,0,"PBKS"],[75,85,30,0,"MI"],[334,73,30,0,"KKR"],[82,81,30,0,"MI"],[10068,90,30,0,"CSK"],[341,80,30,0,"KKR"],[84,75,30,0,"KKR"],[10199,79,30,0,""],[10200,80,30,0,"MI"],[10072,72,30,0,"PBKS"],[349,78,30,0,"PBKS"],[101,84,30,0,"CSK"],[231,78,30,0,"MI"],[105,85,30,0,"RR"],[363,92,30,0,"KKR"],[365,60,30,0,"KKR"],[368,74,30,0,"MI"],[369,72,30,0,"RR"],[115,75,30,0,"SRH"],[244,84,30,0,"MI"],[119,72,30,0,"KKR"],[377,60,30,0,"DC"],[250,77,30,0,"KKR"],[127,93,30,0,"RCB"]]},"2016":{"mode":"mini","purse":4000,"minSquad":11,"teams":["MI","RCB","KKR","DC","PBKS","SRH","GL","RPS"],"ret":{"MI":[[82,365],[368,215],[10198,175],[10200,160],[75,125],[244,110],[231,100],[434,55],[51,50],[171,30]],"RCB":[[127,635],[20,635],[391,240],[10199,160],[175,125],[436,100]],"KKR":[[363,490],[66,310],[341,215],[29,175],[452,175],[365,175],[334,140],[84,125],[52,125],[119,100],[250,85],[301,75]],"DC":[[388,215],[10026,140],[426,75],[377,50]],"PBKS":[[404,215],[203,110],[330,100],[22,75],[349,65]],"SRH":[[188,635],[317,425],[56,85],[429,65]],"GL":[[58,140],[101,125],[54,85],[10141,85],[6,75]],"RPS":[[105,260],[10117,195],[47,175],[312,140],[414,140],[170,140]]},"pool":[62,351,380,67,383,10068,269,444,446,427,386,369,10209,9,443,10105,494,10078,280,115,74,37,10076,10203,395,454,277,460,266,372,451,10137,230,442,276,10205,10003,10099,428,389,10160,448,488,10092,418,10177,10210,457,447,590,417,10115,467,445,10211,10212,10006,463,10161,129,10192,10213,10186,10187,453,336,10188,472,10165,632,534,522,449,10191,394,10214,10215,465,10216],"pl":[[62,80,200,950,"RR"],[351,72,30,850,"CSK"],[380,90,50,700,"RR"],[67,73,200,700,"DC"],[383,75,150,650,"CSK"],[10068,80,200,550,"CSK"],[269,79,200,480,""],[444,73,20,450,""],[446,77,30,420,""],[427,72,20,420,"RR"],[386,72,200,420,"RR"],[369,75,20,400,"RR"],[10209,73,20,400,""],[9,71,200,380,"SRH"],[443,75,150,380,""],[10105,73,50,350,"SRH"],[494,72,20,320,""],[10078,78,200,300,""],[280,74,100,250,"RR"],[115,77,150,230,"SRH"],[74,82,200,230,"RR"],[37,72,200,230,"RCB"],[10076,84,50,230,"CSK"],[10203,71,30,210,""],[395,75,200,200,""],[454,85,20,200,""],[277,72,200,200,"RR"],[460,77,20,190,""],[266,72,30,160,"DC"],[372,72,20,150,""],[451,85,50,140,""],[10137,75,100,130,""],[230,72,20,120,"MI"],[442,74,50,120,"RR"],[276,84,100,100,"MI"],[10205,74,20,100,""],[10003,73,100,100,""],[10099,71,100,100,"PBKS"],[428,72,20,80,"KKR"],[389,74,50,70,""],[10160,75,30,60,"RR"],[448,83,30,55,""],[488,64,30,50,""],[10092,82,50,50,"RCB"],[418,78,50,50,""],[10177,64,50,50,""],[10210,75,50,50,""],[457,76,30,50,""],[447,74,20,35,""],[590,63,20,35,""],[417,63,20,35,""],[10115,61,30,30,""],[467,81,30,30,""],[445,72,30,30,""],[10211,74,30,30,""],[10212,74,30,30,""],[10006,73,30,30,""],[463,74,30,30,""],[10161,56,20,20,"CSK"],[129,71,20,20,""],[10192,74,20,20,"RR"],[10213,72,20,20,""],[10186,70,20,20,""],[10187,56,20,20,""],[453,72,20,20,""],[336,73,20,20,"RR"],[10188,56,20,20,"CSK"],[472,74,20,20,""],[10165,74,20,20,"RCB"],[632,56,20,20,""],[534,56,20,20,""],[522,56,20,20,""],[449,73,20,20,""],[10191,56,20,20,"MI"],[394,74,20,20,""],[10214,72,20,20,""],[10215,72,20,20,""],[465,73,20,20,""],[10216,56,20,20,""],[388,80,30,0,"DC"],[10117,80,30,0,"RR"],[6,72,30,0,"CSK"],[391,81,30,0,"RCB"],[20,93,30,0,"RCB"],[404,80,30,0,"PBKS"],[22,72,30,0,"PBKS"],[29,79,30,0,"KKR"],[10141,73,30,0,"RR"],[414,77,30,0,"DC"],[10026,77,30,0,"DC"],[171,60,30,0,"MI"],[426,72,30,0,"DC"],[301,72,30,0,"KKR"],[429,72,30,0,"SRH"],[175,76,30,0,"RCB"],[47,79,30,0,"CSK"],[170,77,30,0,"CSK"],[434,71,30,0,"MI"],[51,70,30,0,"MI"],[436,74,30,0,"RCB"],[52,76,30,0,"KKR"],[54,73,30,0,"CSK"],[56,73,30,0,"SRH"],[312,77,30,0,"CSK"],[58,77,30,0,"CSK"],[188,93,30,0,"SRH"],[317,88,30,0,"SRH"],[66,84,30,0,"KKR"],[452,79,30,0,""],[330,74,30,0,"PBKS"],[75,76,30,0,"MI"],[203,75,30,0,"PBKS"],[334,77,30,0,"KKR"],[82,86,30,0,"MI"],[84,76,30,0,"KKR"],[341,80,30,0,"KKR"],[10198,79,30,0,"MI"],[10199,78,30,0,"RCB"],[10200,78,30,0,"MI"],[349,72,30,0,"PBKS"],[101,76,30,0,"CSK"],[231,74,30,0,"MI"],[105,82,30,0,"RR"],[363,90,30,0,"KKR"],[365,79,30,0,""],[368,80,30,0,"MI"],[244,75,30,0,"MI"],[119,74,30,0,"KKR"],[377,70,30,0,""],[250,73,30,0,"KKR"],[127,93,30,0,"RCB"]]},"2017":{"mode":"mini","purse":2000,"minSquad":11,"teams":["MI","RCB","KKR","DC","PBKS","SRH","GL","RPS"],"ret":{"MI":[[454,365],[368,365],[443,240],[244,160],[75,160],[10198,160],[231,110],[10200,110],[434,110],[171,110],[51,65],[82,65]],"RCB":[[391,160],[127,125],[175,110],[20,85],[277,75],[62,65],[10199,40],[436,30]],"KKR":[[365,395],[341,285],[84,285],[119,175],[452,140],[250,140],[301,125],[29,125],[334,110],[52,110],[66,85],[363,30]],"DC":[[460,215],[426,175],[386,140],[10026,125],[369,75],[377,65],[388,30]],"PBKS":[[404,310],[330,260],[383,110],[349,100],[22,85],[203,30]],"SRH":[[317,525],[188,425],[429,195],[56,140],[67,125],[10068,110]],"GL":[[488,395],[58,240],[37,140],[276,125],[6,125],[10076,110],[447,110],[54,65],[10141,55],[101,30]],"RPS":[[414,240],[493,195],[312,140],[10117,125],[472,85],[47,65],[9,40],[105,40],[170,30]]},"pool":[477,476,492,431,422,478,475,403,185,482,307,491,10101,474,237,510,370,10157,10103,479,444,351,484,10205,10113,379,468,10143,489,44,456,501,494,373,480,10151,266,490,10036,541,500,107,230,412,453,10217,284,506,535,590,10192,481,486,508,658,639,10218,485],"pl":[[477,91,200,1450,""],[476,72,50,1200,""],[492,77,100,500,""],[431,72,150,500,"SRH"],[422,80,200,450,""],[478,77,200,420,""],[475,88,50,400,""],[403,89,100,350,"DC"],[185,83,30,320,"SRH"],[482,72,20,300,""],[307,74,30,280,"RCB"],[491,79,20,260,""],[10101,74,200,200,""],[474,74,20,200,""],[237,72,200,200,"SRH"],[510,70,20,200,""],[370,76,200,200,"PBKS"],[10157,72,100,100,""],[10103,76,100,100,""],[479,76,100,100,""],[444,69,20,100,"RPS"],[351,81,30,100,"DC"],[484,69,20,85,""],[10205,68,30,75,"GL"],[10113,72,30,60,""],[379,67,30,55,"PBKS"],[468,72,50,50,"RCB"],[10143,75,50,50,""],[489,76,50,50,""],[44,75,50,50,""],[456,72,50,50,"MI"],[501,69,50,50,""],[494,75,30,50,""],[373,62,30,30,""],[480,76,30,30,""],[10151,62,30,30,""],[266,90,30,30,"KKR"],[490,75,30,30,""],[10036,75,30,30,""],[541,62,30,30,""],[500,62,30,30,""],[107,75,30,30,"RPS"],[230,72,20,25,"SRH"],[412,76,20,25,""],[453,72,20,20,"GL"],[10217,75,20,20,""],[284,72,20,20,""],[506,56,20,20,""],[535,56,20,20,""],[590,56,20,20,""],[10192,56,20,20,"GL"],[481,75,20,20,""],[486,78,20,20,""],[508,56,20,20,""],[658,56,20,20,""],[639,56,20,20,""],[10218,74,20,20,""],[485,74,20,20,""],[386,77,30,0,"DC"],[388,60,30,0,"DC"],[10117,76,30,0,"RPS"],[6,76,30,0,"GL"],[391,78,30,0,"RCB"],[383,75,30,0,"PBKS"],[9,69,30,0,"RPS"],[20,73,30,0,"RCB"],[277,72,30,0,"RCB"],[404,84,30,0,"PBKS"],[22,73,30,0,"PBKS"],[276,76,30,0,"GL"],[29,76,30,0,"KKR"],[10141,71,30,0,"GL"],[414,81,30,0,"DC"],[37,77,30,0,"GL"],[426,79,30,0,"DC"],[171,75,30,0,""],[10026,76,30,0,"DC"],[301,76,30,0,"KKR"],[429,80,30,0,"SRH"],[175,75,30,0,"RCB"],[47,72,30,0,"RPS"],[170,60,30,0,"RPS"],[434,75,30,0,"MI"],[51,72,30,0,"MI"],[436,60,30,0,"RCB"],[52,75,30,0,"KKR"],[54,72,30,0,"GL"],[56,77,30,0,"SRH"],[312,77,30,0,"RPS"],[58,81,30,0,"GL"],[443,81,30,0,"MI"],[188,88,30,0,"SRH"],[317,90,30,0,"SRH"],[62,72,30,0,"RCB"],[447,75,30,0,"GL"],[66,73,30,0,"KKR"],[67,76,30,0,"SRH"],[452,77,30,0,"KKR"],[454,86,30,0,"MI"],[330,82,30,0,"PBKS"],[75,78,30,0,"MI"],[460,80,30,0,"DC"],[203,60,30,0,"PBKS"],[334,75,30,0,"KKR"],[82,72,30,0,"MI"],[84,83,30,0,"KKR"],[341,83,30,0,"KKR"],[10198,78,30,0,"MI"],[10199,69,30,0,"RCB"],[10200,75,30,0,"MI"],[10068,75,30,0,"SRH"],[472,73,30,0,"RPS"],[10076,75,30,0,"GL"],[349,74,30,0,"PBKS"],[101,60,30,0,"GL"],[231,75,30,0,"MI"],[488,87,30,0,""],[105,69,30,0,"RPS"],[363,60,30,0,"KKR"],[365,87,30,0,"KKR"],[493,80,30,0,""],[368,86,30,0,"MI"],[369,72,30,0,"DC"],[244,78,30,0,"MI"],[119,79,30,0,"KKR"],[377,72,30,0,"DC"],[250,77,30,0,"KKR"],[127,76,30,0,"RCB"]]},"2018":{"mode":"mega","purse":8000,"teams":["CSK","DC","KKR","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[47,1500],[58,1100],[54,700]],"DC":[[460,800],[380,710],[426,700]],"KKR":[[341,850],[363,700]],"MI":[[82,1500],[434,1100],[368,700]],"PBKS":[[404,675]],"RCB":[[20,1700],[127,1100],[436,175]],"RR":[[335,1200]],"SRH":[[188,1200],[317,850]]},"pool":[477,266,381,119,365,407,330,475,454,386,257,170,478,37,488,516,101,84,276,447,510,448,391,452,369,244,422,56,185,22,443,492,52,250,105,146,509,507,62,503,382,6,427,471,486,577,296,334,417,493,372,349,429,534,377,535,412,402,511,29,388,491,439,383,231,442,418,487,444,451,403,431,446,175,75,370,203,301,67,445,481,66,514,528,51,312,283,547,479,505,129,812,204,519,376,453,468,414,167,44,285,490,351,463,159,280,81,484,506,472,508,107,74,360,502,910,530,917,513,373,480,628,437,524,545,277,523,482,474,186,926,900,532,230,886,336,563,409,242,907,526,339,284,894,912,906,522,919,892,690,504,904,891,627,589,582,449,905,529,517,394,533,908,916,421,552,551,902],"pl":[[47,91,200,0,""],[58,87,150,0,""],[54,87,150,0,""],[460,92,200,0,""],[380,77,100,0,""],[426,84,150,0,""],[341,92,200,0,""],[363,90,200,0,""],[82,84,150,0,""],[434,90,200,0,""],[368,90,200,0,""],[404,81,100,0,""],[20,91,200,0,""],[127,92,200,0,""],[436,66,50,0,""],[335,88,200,0,""],[188,88,200,0,""],[317,85,150,0,""],[477,89,200,1250,""],[266,83,150,1150,""],[381,93,200,1100,""],[119,81,100,1100,""],[365,88,200,960,""],[407,87,150,940,""],[330,86,150,900,""],[475,92,200,900,""],[454,90,200,880,""],[386,87,150,800,""],[257,73,75,780,""],[170,87,150,760,""],[478,78,100,740,""],[37,89,200,740,""],[488,91,200,720,""],[516,85,150,720,""],[101,85,150,640,""],[84,82,150,640,""],[276,77,100,620,""],[447,83,150,620,""],[510,87,150,620,""],[448,77,100,620,""],[391,87,150,600,""],[452,86,150,580,""],[369,81,100,560,""],[244,78,100,540,""],[422,81,100,540,""],[56,85,150,520,""],[185,75,75,500,""],[22,74,75,500,""],[443,87,150,440,""],[492,80,100,420,""],[52,82,150,420,""],[250,88,200,420,""],[105,78,100,400,""],[146,86,150,400,""],[509,72,75,400,""],[507,87,150,400,""],[62,87,150,400,""],[503,82,150,380,""],[382,86,150,380,""],[6,75,75,360,""],[427,73,75,360,""],[471,79,100,340,""],[486,77,100,340,""],[577,78,100,320,""],[296,71,75,320,""],[334,83,150,320,""],[417,79,100,320,""],[493,76,100,320,""],[372,79,100,300,""],[349,70,75,300,""],[429,84,150,300,""],[534,76,100,300,""],[377,70,75,300,""],[535,76,100,300,""],[412,79,100,300,""],[402,83,150,300,""],[511,74,75,300,""],[29,70,75,280,""],[388,74,75,280,""],[491,78,100,260,""],[439,79,100,260,""],[383,72,75,240,""],[231,84,150,220,""],[442,70,75,220,""],[418,75,75,220,""],[487,77,100,220,""],[444,73,75,220,""],[451,77,100,220,""],[403,74,75,220,""],[431,80,100,220,""],[446,74,75,200,""],[175,79,100,200,""],[75,76,100,200,""],[370,67,50,200,""],[203,72,75,200,""],[301,81,100,200,""],[67,69,50,200,""],[445,68,50,190,""],[481,71,75,190,""],[66,75,75,190,""],[514,74,75,180,""],[528,75,75,170,""],[51,72,75,170,""],[312,70,75,160,""],[283,71,75,150,""],[547,70,75,150,""],[479,68,50,150,""],[505,64,50,150,""],[129,70,75,150,""],[812,69,50,140,""],[204,69,50,140,""],[519,75,75,120,""],[376,64,50,110,""],[453,67,50,100,""],[468,64,50,100,""],[414,71,75,100,""],[167,65,50,100,""],[44,63,50,100,""],[285,67,50,100,""],[490,66,50,100,""],[351,63,50,100,""],[463,68,50,100,""],[159,64,50,100,""],[280,71,75,100,""],[81,67,50,100,""],[484,67,50,95,""],[506,65,50,85,""],[472,76,75,80,""],[508,62,50,80,""],[107,66,50,80,""],[74,67,50,75,""],[360,65,50,75,""],[502,65,50,70,""],[910,65,50,60,""],[530,67,50,55,""],[917,65,50,55,""],[513,61,30,50,""],[373,68,50,50,""],[480,70,50,50,""],[628,64,50,50,""],[437,64,50,50,""],[524,77,50,50,""],[545,64,50,50,""],[277,63,50,50,""],[523,62,30,40,""],[482,63,30,40,""],[474,62,30,30,""],[186,60,30,30,""],[926,62,30,30,""],[900,62,30,30,""],[532,61,30,30,""],[230,58,30,20,""],[886,58,30,20,""],[336,58,30,20,""],[563,58,30,20,""],[409,58,30,20,""],[242,58,30,20,""],[907,58,30,20,""],[526,58,30,20,""],[339,65,30,20,""],[284,58,30,20,""],[894,58,30,20,""],[912,58,30,20,""],[906,58,30,20,""],[522,58,30,20,""],[919,58,30,20,""],[892,58,30,20,""],[690,58,30,20,""],[504,71,30,20,""],[904,58,30,20,""],[891,58,30,20,""],[627,58,30,20,""],[589,58,30,20,""],[582,58,30,20,""],[449,58,30,20,""],[905,58,30,20,""],[529,58,30,20,""],[517,58,30,20,""],[394,58,30,20,""],[533,67,30,20,""],[908,58,30,20,""],[916,58,30,20,""],[421,72,30,20,""],[552,58,30,20,""],[551,58,30,20,""],[902,58,30,20,""]]},"2019":{"mode":"mini","purse":4000,"teams":["CSK","DC","KKR","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[47,1500],[58,1100],[257,780],[54,700],[101,640],[185,500],[62,400],[439,260],[231,220],[75,200],[203,200],[312,160],[414,100],[463,100],[472,80],[545,50],[526,20]],"DC":[[460,800],[380,710],[426,700],[492,420],[146,400],[412,300],[431,220],[445,190],[519,120],[502,70],[339,20],[533,20]],"KKR":[[365,960],[341,850],[37,740],[363,700],[84,640],[452,580],[52,420],[471,340],[514,180],[508,80]],"MI":[[82,1500],[434,1100],[454,880],[368,700],[447,620],[244,540],[503,380],[334,320],[418,220],[481,190],[547,150],[563,20],[504,20],[552,20]],"PBKS":[[381,1100],[170,760],[488,720],[369,560],[507,400],[372,300],[349,300],[175,200],[285,100]],"RCB":[[20,1700],[127,1100],[391,600],[250,420],[493,320],[535,300],[491,260],[487,220],[528,170],[51,170],[351,100],[280,100],[506,85]],"RR":[[477,1250],[335,1200],[386,800],[516,720],[510,620],[443,440],[105,400],[486,340],[74,75],[277,50],[522,20],[529,20],[421,20],[551,20]],"SRH":[[188,1200],[119,1100],[475,900],[317,850],[382,380],[427,360],[429,300],[534,300],[402,300],[301,200],[66,190],[490,100],[484,95],[517,20]]},"pool":[266,543,542,316,404,446,383,536,377,565,541,537,453,442,307,538,371,171,560,489,546,22,9,562,554,456,179,67,566,544,550,762,557,360,515,539,555,636,436,923,895,568,558,889,571,559,599,376,556,444,494,459,897,561,540,553,574,327,913],"pl":[[47,90,200,0,"CSK"],[58,87,150,0,"CSK"],[257,73,75,0,"CSK"],[54,86,150,0,"CSK"],[101,85,150,0,"CSK"],[185,74,75,0,"CSK"],[62,86,150,0,"CSK"],[439,79,100,0,"CSK"],[231,83,150,0,"CSK"],[75,74,75,0,"CSK"],[203,66,50,0,"CSK"],[312,70,75,0,"CSK"],[414,70,75,0,"CSK"],[463,67,50,0,"CSK"],[472,75,75,0,"CSK"],[545,72,75,0,"CSK"],[526,58,30,0,"CSK"],[460,92,200,0,"DC"],[380,77,100,0,"DC"],[426,84,150,0,"DC"],[492,88,200,0,"DC"],[146,84,150,0,"DC"],[412,79,100,0,"DC"],[431,79,100,0,"DC"],[445,68,50,0,"DC"],[519,74,75,0,"DC"],[502,63,50,0,"DC"],[339,64,50,0,"DC"],[533,66,50,0,"DC"],[365,87,150,0,"KKR"],[341,92,200,0,"KKR"],[37,88,200,0,"KKR"],[363,90,200,0,"KKR"],[84,82,150,0,"KKR"],[452,86,150,0,"KKR"],[52,81,100,0,"KKR"],[471,77,100,0,"KKR"],[514,73,75,0,"KKR"],[508,61,30,0,"KKR"],[82,84,150,0,"MI"],[434,90,200,0,"MI"],[454,90,200,0,"MI"],[368,90,200,0,"MI"],[447,82,150,0,"MI"],[244,76,100,0,"MI"],[503,80,100,0,"MI"],[334,82,150,0,"MI"],[418,73,75,0,"MI"],[481,82,150,0,"MI"],[547,71,75,0,"MI"],[563,58,30,0,"MI"],[504,70,75,0,"MI"],[552,58,30,0,"MI"],[381,93,200,0,"PBKS"],[170,87,150,0,"PBKS"],[488,91,200,0,"PBKS"],[369,81,100,0,"PBKS"],[507,85,150,0,"PBKS"],[372,77,100,0,"PBKS"],[349,69,50,0,"PBKS"],[175,78,100,0,"PBKS"],[285,67,50,0,"PBKS"],[20,90,200,0,"RCB"],[127,92,200,0,"RCB"],[391,86,150,0,"RCB"],[250,87,150,0,"RCB"],[493,74,75,0,"RCB"],[535,78,100,0,"RCB"],[491,76,100,0,"RCB"],[487,77,100,0,"RCB"],[528,74,75,0,"RCB"],[51,71,75,0,"RCB"],[351,62,50,0,"RCB"],[280,69,50,0,"RCB"],[506,64,50,0,"RCB"],[477,89,200,0,"RR"],[335,82,150,0,"RR"],[386,87,150,0,"RR"],[516,84,150,0,"RR"],[510,86,150,0,"RR"],[443,87,150,0,"RR"],[105,77,100,0,"RR"],[486,75,75,0,"RR"],[74,66,50,0,"RR"],[277,62,50,0,"RR"],[522,58,30,0,"RR"],[529,58,30,0,"RR"],[421,71,75,0,"RR"],[551,58,30,0,"RR"],[188,91,200,0,"SRH"],[119,81,100,0,"SRH"],[475,92,200,0,"SRH"],[317,85,150,0,"SRH"],[382,85,150,0,"SRH"],[427,72,75,0,"SRH"],[429,83,150,0,"SRH"],[534,83,150,0,"SRH"],[402,81,100,0,"SRH"],[301,81,100,0,"SRH"],[66,74,75,0,"SRH"],[490,64,50,0,"SRH"],[484,65,50,0,"SRH"],[517,58,30,0,"SRH"],[266,81,100,840,"RR"],[543,86,150,840,""],[542,83,150,720,""],[316,77,100,640,""],[404,78,100,500,"PBKS"],[446,77,100,500,"SRH"],[383,75,75,500,"PBKS"],[536,73,75,500,""],[377,71,75,480,"DC"],[565,80,100,480,""],[541,78,100,420,""],[537,72,75,420,""],[453,70,75,360,"PBKS"],[442,70,75,340,"PBKS"],[307,70,75,240,""],[538,82,150,220,""],[371,72,75,200,""],[171,75,75,200,""],[560,71,75,200,""],[489,65,50,160,""],[546,63,50,150,""],[22,67,50,120,"SRH"],[9,78,100,110,""],[562,70,75,110,""],[554,67,50,100,""],[456,66,50,100,""],[179,67,50,100,""],[67,66,50,100,"PBKS"],[566,65,50,80,""],[544,67,50,75,""],[550,69,50,75,""],[762,64,50,65,""],[557,63,50,50,""],[360,65,50,50,"DC"],[515,62,50,50,"RR"],[539,69,50,50,""],[555,65,50,50,""],[636,62,30,30,""],[436,61,30,25,"RCB"],[923,58,30,20,""],[895,58,30,20,""],[568,58,30,20,""],[558,59,30,20,""],[889,58,30,20,""],[571,58,30,20,""],[559,58,30,20,""],[599,58,30,20,""],[376,58,30,20,"RCB"],[556,58,30,20,""],[444,63,30,20,"RCB"],[494,58,30,20,""],[459,58,30,20,""],[897,58,30,20,""],[561,58,30,20,""],[540,57,30,20,""],[553,66,30,20,""],[574,58,30,20,""],[327,58,30,20,""],[913,58,30,20,""]]},"2020":{"mode":"mini","purse":3000,"teams":["CSK","DC","KKR","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[47,1500],[257,780],[54,700],[101,640],[185,500],[62,400],[439,260],[231,220],[203,200],[312,160],[414,100],[472,80],[524,50],[545,50],[589,20],[582,20],[574,20]],"DC":[[460,800],[426,700],[404,500],[492,420],[146,400],[519,120],[9,110],[502,70],[339,20]],"KKR":[[341,850],[37,740],[363,700],[452,580],[471,340],[577,320],[511,300],[514,180],[489,160],[508,80]],"MI":[[82,1500],[434,1100],[454,880],[368,700],[447,620],[244,540],[334,320],[481,190]],"PBKS":[[381,1100],[369,560],[377,480],[541,420],[507,400],[175,200],[285,100],[436,25],[558,20],[559,20],[444,20]],"RCB":[[20,1700],[127,1100],[391,600],[536,500],[250,420],[493,320],[535,300],[491,260],[528,170],[360,50],[571,20]],"RR":[[477,1250],[335,1200],[386,800],[516,720],[443,440],[307,240],[522,20],[553,20],[421,20]],"SRH":[[188,1200],[119,1100],[475,900],[317,850],[382,380],[429,300],[534,300],[402,300],[538,220],[22,120],[490,100],[159,100],[484,95],[482,40]]},"pool":[422,330,380,570,403,537,52,542,237,448,395,543,468,266,84,583,575,365,115,576,269,569,573,598,478,479,580,488,584,512,603,349,486,565,427,602,578,406,383,562,107,579,615,886,888,581,935,610,572,585,720,627,459,905,400,937,654,658,587,918,586],"pl":[[47,90,200,0,"CSK"],[257,75,75,0,"CSK"],[54,87,150,0,"CSK"],[101,84,150,0,"CSK"],[185,73,75,0,"CSK"],[62,83,150,0,"CSK"],[439,75,75,0,"CSK"],[231,78,100,0,"CSK"],[203,67,50,0,"CSK"],[312,72,75,0,"CSK"],[414,80,100,0,"CSK"],[472,80,100,0,"CSK"],[524,76,100,0,"CSK"],[545,71,75,0,"CSK"],[589,59,30,0,"CSK"],[582,58,30,0,"CSK"],[574,65,50,0,"CSK"],[460,92,200,0,"DC"],[426,84,150,0,"DC"],[404,84,150,0,"DC"],[492,88,200,0,"DC"],[146,84,150,0,"DC"],[519,75,75,0,"DC"],[9,76,100,0,"DC"],[502,63,50,0,"DC"],[339,60,30,0,"DC"],[341,90,200,0,"KKR"],[37,86,150,0,"KKR"],[363,91,200,0,"KKR"],[452,81,100,0,"KKR"],[471,81,100,0,"KKR"],[577,75,75,0,"KKR"],[511,72,75,0,"KKR"],[514,73,75,0,"KKR"],[489,64,50,0,"KKR"],[508,63,50,0,"KKR"],[82,86,150,0,"MI"],[434,92,200,0,"MI"],[454,90,200,0,"MI"],[368,91,200,0,"MI"],[447,77,100,0,"MI"],[244,82,150,0,"MI"],[334,82,150,0,"MI"],[481,81,100,0,"MI"],[381,92,200,0,"PBKS"],[369,81,100,0,"PBKS"],[377,80,100,0,"PBKS"],[541,80,100,0,"PBKS"],[507,76,100,0,"PBKS"],[175,82,150,0,"PBKS"],[285,72,75,0,"PBKS"],[436,65,50,0,"PBKS"],[558,59,30,0,"PBKS"],[559,57,30,0,"PBKS"],[444,66,50,0,"PBKS"],[20,92,200,0,"RCB"],[127,92,200,0,"RCB"],[391,87,150,0,"RCB"],[536,71,75,0,"RCB"],[250,79,100,0,"RCB"],[493,73,75,0,"RCB"],[535,79,100,0,"RCB"],[491,74,75,0,"RCB"],[528,79,100,0,"RCB"],[360,65,50,0,"RCB"],[571,71,75,0,"RCB"],[477,83,150,0,"RR"],[335,82,150,0,"RR"],[386,87,150,0,"RR"],[516,86,150,0,"RR"],[443,86,150,0,"RR"],[307,69,50,0,"RR"],[522,58,30,0,"RR"],[553,65,50,0,"RR"],[421,75,75,0,"RR"],[188,93,200,0,"SRH"],[119,84,150,0,"SRH"],[475,91,200,0,"SRH"],[317,86,150,0,"SRH"],[382,80,100,0,"SRH"],[429,76,100,0,"SRH"],[534,82,150,0,"SRH"],[402,79,100,0,"SRH"],[538,83,150,0,"SRH"],[22,69,50,0,"SRH"],[490,75,75,0,"SRH"],[159,65,50,0,"SRH"],[484,64,50,0,"SRH"],[482,74,75,0,"SRH"],[422,87,150,1550,"MI"],[330,86,150,1075,"DC"],[380,80,100,1000,"DC"],[570,81,100,850,""],[403,82,150,800,"RCB"],[537,75,75,775,"RCB"],[52,82,150,675,"KKR"],[542,81,100,550,"PBKS"],[237,85,150,525,""],[448,79,100,480,"RCB"],[395,78,100,400,""],[543,87,150,400,"PBKS"],[468,68,50,300,"SRH"],[266,73,75,300,"RR"],[84,75,75,300,"KKR"],[583,66,50,240,""],[575,68,50,240,""],[365,81,100,200,"KKR"],[115,70,75,200,"RCB"],[576,70,75,200,""],[269,72,75,200,""],[569,79,100,200,""],[573,69,50,190,""],[598,71,75,190,""],[478,68,50,150,"RCB"],[479,68,50,150,"DC"],[580,70,75,130,""],[488,71,75,100,"PBKS"],[584,63,50,100,""],[512,66,50,100,"KKR"],[603,66,50,80,""],[349,68,50,75,"PBKS"],[486,68,50,60,"RR"],[565,65,50,55,"PBKS"],[427,63,50,50,"SRH"],[602,64,50,50,""],[578,66,50,50,""],[406,62,50,50,""],[383,64,50,50,"CSK"],[562,67,50,50,"RR"],[107,64,50,50,"MI"],[579,64,30,20,""],[615,59,30,20,""],[886,59,30,20,"RCB"],[888,59,30,20,""],[581,59,30,20,""],[935,59,30,20,""],[610,59,30,20,""],[572,60,30,20,""],[585,59,30,20,""],[720,59,30,20,""],[627,59,30,20,"MI"],[459,59,30,20,"KKR"],[905,59,30,20,"RCB"],[400,59,30,20,""],[937,59,30,20,""],[654,59,30,20,""],[658,59,30,20,""],[587,61,30,20,""],[918,59,30,20,""],[586,59,30,20,""]]},"2021":{"mode":"mini","purse":4000,"teams":["CSK","DC","KKR","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[47,1500],[58,1100],[54,700],[101,640],[542,550],[439,260],[231,220],[576,200],[312,160],[414,100],[472,80],[524,50],[523,40],[574,20]],"DC":[[460,800],[537,775],[426,700],[404,500],[448,480],[492,420],[146,400],[478,150],[519,120],[9,110],[502,70],[585,20]],"KKR":[[422,1550],[341,850],[37,740],[363,700],[237,525],[543,400],[471,340],[577,320],[511,300],[514,180],[489,160],[486,60]],"MI":[[82,1500],[434,1100],[454,880],[368,700],[447,620],[244,540],[334,320],[365,200],[481,190],[107,50]],"PBKS":[[381,1100],[377,480],[541,420],[468,300],[175,200],[569,200],[285,100],[565,55],[427,50],[436,25],[558,20],[559,20],[610,20],[444,20]],"RCB":[[20,1700],[127,1100],[391,600],[395,400],[493,320],[535,300],[491,260],[571,20],[587,20]],"RR":[[477,1250],[386,800],[443,440],[266,300],[575,240],[580,130],[603,80],[349,75],[615,20],[522,20],[553,20],[421,20]],"SRH":[[188,1200],[119,1100],[475,900],[317,850],[382,380],[429,300],[534,300],[402,300],[538,220],[573,190],[598,190],[22,120],[490,100],[482,40],[579,20]]},"pool":[380,591,330,595,510,597,528,596,512,403,283,536,179,450,301,52,335,75,257,463,604,507,594,451,250,418,602,555,225,406,369,351,432,599,684,939,914,928,428,618,600,720,592,909,593,601,394,903,499,605,642,920,633,607,483,683],"pl":[[47,82,150,0,"CSK"],[58,83,150,0,"CSK"],[54,90,200,0,"CSK"],[101,84,150,0,"CSK"],[542,86,150,0,"CSK"],[439,77,100,0,"CSK"],[231,74,75,0,"CSK"],[576,71,75,0,"CSK"],[312,79,100,0,"CSK"],[414,75,75,0,"CSK"],[472,79,100,0,"CSK"],[524,66,50,0,"CSK"],[523,64,50,0,"CSK"],[574,62,50,0,"CSK"],[460,84,150,0,"DC"],[537,77,100,0,"DC"],[426,86,150,0,"DC"],[404,88,200,0,"DC"],[448,86,150,0,"DC"],[492,87,150,0,"DC"],[146,78,100,0,"DC"],[478,72,75,0,"DC"],[519,72,75,0,"DC"],[9,78,100,0,"DC"],[502,62,50,0,"DC"],[585,69,50,0,"DC"],[422,88,200,0,"KKR"],[341,87,150,0,"KKR"],[37,79,100,0,"KKR"],[363,86,150,0,"KKR"],[237,86,150,0,"KKR"],[543,87,150,0,"KKR"],[471,80,100,0,"KKR"],[577,76,100,0,"KKR"],[511,79,100,0,"KKR"],[514,74,75,0,"KKR"],[489,73,75,0,"KKR"],[486,66,50,0,"KKR"],[82,85,150,0,"MI"],[434,92,200,0,"MI"],[454,89,200,0,"MI"],[368,91,200,0,"MI"],[447,82,150,0,"MI"],[244,88,200,0,"MI"],[334,85,150,0,"MI"],[365,81,100,0,"MI"],[481,81,100,0,"MI"],[107,64,50,0,"MI"],[381,92,200,0,"PBKS"],[377,86,150,0,"PBKS"],[541,86,150,0,"PBKS"],[468,73,75,0,"PBKS"],[175,79,100,0,"PBKS"],[569,80,100,0,"PBKS"],[285,81,100,0,"PBKS"],[565,62,50,0,"PBKS"],[427,67,50,0,"PBKS"],[436,62,50,0,"PBKS"],[558,64,50,0,"PBKS"],[559,58,30,0,"PBKS"],[610,59,30,0,"PBKS"],[444,70,75,0,"PBKS"],[20,90,200,0,"RCB"],[127,92,200,0,"RCB"],[391,90,200,0,"RCB"],[395,78,100,0,"RCB"],[493,81,100,0,"RCB"],[535,78,100,0,"RCB"],[491,76,100,0,"RCB"],[571,71,75,0,"RCB"],[587,61,30,0,"RCB"],[477,85,150,0,"RR"],[386,90,200,0,"RR"],[443,82,150,0,"RR"],[266,72,75,0,"RR"],[575,68,50,0,"RR"],[580,71,75,0,"RR"],[603,67,50,0,"RR"],[349,68,50,0,"RR"],[615,59,30,0,"RR"],[522,58,30,0,"RR"],[553,64,50,0,"RR"],[421,72,75,0,"RR"],[188,92,200,0,"SRH"],[119,84,150,0,"SRH"],[475,92,200,0,"SRH"],[317,84,150,0,"SRH"],[382,72,75,0,"SRH"],[429,75,75,0,"SRH"],[534,77,100,0,"SRH"],[402,82,150,0,"SRH"],[538,78,100,0,"SRH"],[573,68,50,0,"SRH"],[598,65,50,0,"SRH"],[22,70,75,0,"SRH"],[490,72,75,0,"SRH"],[482,76,100,0,"SRH"],[579,66,50,0,"SRH"],[380,90,200,1625,"RCB"],[591,82,150,1500,""],[330,86,150,1425,"PBKS"],[595,76,100,1400,""],[510,78,100,925,"PBKS"],[597,75,75,800,""],[528,82,150,700,"RCB"],[596,75,75,525,""],[512,77,100,525,"RR"],[403,79,100,500,"MI"],[283,76,100,480,"DC"],[536,77,100,440,"RCB"],[179,79,100,420,"PBKS"],[450,72,75,320,""],[301,71,75,320,"SRH"],[52,74,75,240,"CSK"],[335,74,75,220,"RR"],[75,83,150,200,"CSK"],[257,67,50,200,"CSK"],[463,73,75,200,"CSK"],[604,65,50,150,""],[507,65,50,150,"PBKS"],[594,77,100,120,""],[451,76,100,100,"MI"],[250,65,50,100,"RCB"],[418,67,50,75,"MI"],[602,67,50,75,"SRH"],[555,66,50,75,"RR"],[225,65,50,50,""],[406,62,50,50,"PBKS"],[369,65,50,50,"PBKS"],[351,64,50,50,"RCB"],[432,64,30,30,"DC"],[599,63,30,30,"DC"],[684,59,30,20,""],[939,59,30,20,""],[914,59,30,20,""],[928,59,30,20,""],[428,59,30,20,"KKR"],[618,59,30,20,""],[600,59,30,20,""],[720,59,30,20,"KKR"],[592,60,30,20,""],[909,59,30,20,""],[593,59,30,20,""],[601,58,30,20,""],[394,59,30,20,"SRH"],[903,59,30,20,""],[499,59,30,20,""],[605,61,30,20,""],[642,59,30,20,""],[920,59,30,20,""],[633,59,30,20,""],[607,71,30,20,""],[483,59,30,20,""],[683,59,30,20,""]]},"2022":{"mode":"mega","purse":9000,"teams":["CSK","DC","GT","KKR","LSG","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[54,1600],[47,1200],[528,800],[574,600]],"DC":[[460,1600],[404,900],[519,750],[568,650]],"GT":[[434,1500],[475,1500],[514,800]],"KKR":[[363,1200],[543,800],[607,800],[341,600]],"LSG":[[381,1700],[448,920],[569,400]],"MI":[[82,1600],[368,1200],[334,800],[244,600]],"PBKS":[[285,1200],[558,400]],"RCB":[[20,1500],[330,1100],[491,700]],"RR":[[386,1400],[443,1000],[575,400]],"SRH":[[429,1400],[579,400],[617,400]]},"pool":[447,472,426,555,339,541,439,606,502,489,527,492,412,596,389,493,486,537,454,56,611,516,471,431,571,576,629,505,422,511,312,231,538,388,530,269,391,188,377,621,427,37,534,481,170,119,101,317,594,592,580,536,482,559,553,468,603,643,349,634,654,500,626,608,588,535,548,302,430,587,525,628,503,479,452,451,403,623,84,463,605,250,633,450,545,22,437,624,444,520,616,406,662,280,476,369,417,266,657,930,577,256,105,619,490,640,597,560,522,510,786,647,602,547,612,645,421,382,637,585,504,565,499,769,508,379,372,622,896,630,652,360,185,663,524,590,402,658,296,614,307,483,680,659,885,684,484,428,686,642,893,610,620,644,942,566,940,563,931,667,927,901,681,625,648,890,939,636,675,914,646,432,632,653,523,641,618,830,376,721,627,631,582,129,922,660,573,938,638,943,540,898,601,635,436,813,639,941,651,705,485,586,842,899],"pl":[[54,93,200,0,"CSK"],[47,78,100,0,"CSK"],[528,87,150,0,"CSK"],[574,86,150,0,"CSK"],[460,87,150,0,"DC"],[404,91,200,0,"DC"],[519,88,200,0,"DC"],[568,87,150,0,"DC"],[434,86,150,0,"MI"],[475,94,200,0,"SRH"],[514,86,150,0,"KKR"],[363,88,200,0,"KKR"],[543,90,200,0,"KKR"],[607,86,150,0,"KKR"],[341,88,200,0,"KKR"],[381,94,200,0,"PBKS"],[448,84,150,0,"DC"],[569,85,150,0,"PBKS"],[82,86,150,0,"MI"],[368,93,200,0,"MI"],[334,89,200,0,"MI"],[244,87,150,0,"MI"],[285,92,200,0,"PBKS"],[558,82,150,0,"PBKS"],[20,87,150,0,"RCB"],[330,90,200,0,"RCB"],[491,86,150,0,"RCB"],[386,92,200,0,"RR"],[443,89,200,0,"RR"],[575,76,100,0,"RR"],[429,83,150,0,"SRH"],[579,77,100,0,"SRH"],[617,74,75,0,"SRH"],[447,89,200,1525,"MI"],[472,88,200,1400,"CSK"],[426,83,150,1225,"DC"],[555,75,75,1150,"RR"],[339,89,200,1075,"RCB"],[541,81,100,1075,"PBKS"],[439,90,200,1075,"CSK"],[606,73,75,1075,"RCB"],[502,88,200,1000,"DC"],[489,88,200,1000,"KKR"],[527,83,150,1000,"KKR"],[492,89,200,925,"DC"],[412,88,200,900,"RR"],[596,80,100,900,"PBKS"],[389,90,200,875,"SRH"],[493,86,150,875,"RCB"],[486,85,150,850,"KKR"],[537,88,200,850,"DC"],[454,86,150,825,"MI"],[56,90,200,825,"DC"],[611,87,150,825,"RCB"],[516,91,200,800,"RR"],[471,84,150,800,"KKR"],[431,88,200,800,"MI"],[571,86,150,775,"RCB"],[576,83,150,775,"CSK"],[629,77,100,775,""],[505,82,150,750,"CSK"],[422,83,150,725,"KKR"],[511,85,150,725,"KKR"],[312,89,200,700,"CSK"],[231,84,150,675,"CSK"],[538,81,100,675,"SRH"],[388,81,100,675,"MI"],[530,81,100,650,"SRH"],[269,84,150,650,"SRH"],[391,88,200,650,"RCB"],[188,79,100,625,"SRH"],[377,87,150,625,"PBKS"],[621,76,100,600,""],[427,80,100,575,"PBKS"],[37,77,100,550,"KKR"],[534,79,100,525,"SRH"],[481,85,150,525,"MI"],[170,86,150,500,"DC"],[119,79,100,460,"SRH"],[101,84,150,440,"CSK"],[317,81,100,420,"SRH"],[594,83,150,420,"RR"],[592,74,75,420,"MI"],[580,75,75,400,"RR"],[536,78,100,400,"RR"],[482,77,100,400,"SRH"],[559,78,100,380,"PBKS"],[553,72,75,380,"RR"],[468,75,75,360,"PBKS"],[603,71,75,340,"RR"],[643,78,100,320,""],[349,70,75,300,"RR"],[634,76,100,300,""],[654,80,100,300,"CSK"],[500,81,100,280,""],[626,72,75,260,""],[608,72,75,260,"PBKS"],[588,70,75,260,"RCB"],[535,70,75,260,"RCB"],[548,77,100,240,"MI"],[302,71,75,240,""],[430,67,50,240,""],[587,79,100,240,"RCB"],[525,75,75,200,"CSK"],[628,78,100,200,"RR"],[503,76,100,200,"RR"],[479,71,75,200,"SRH"],[452,72,75,200,"KKR"],[451,80,100,200,"RR"],[403,79,100,200,"MI"],[623,74,75,200,""],[84,72,75,200,"CSK"],[463,73,75,200,"DC"],[605,73,75,200,"RCB"],[250,66,50,200,"DC"],[633,72,75,200,"KKR"],[450,69,50,190,"MI"],[545,71,75,190,"CSK"],[22,71,75,190,"SRH"],[437,73,75,170,"MI"],[624,81,100,170,""],[444,73,75,160,"PBKS"],[520,71,75,150,"SRH"],[616,66,50,150,"RR"],[406,72,75,150,"MI"],[662,71,75,150,""],[280,72,75,150,"KKR"],[476,68,50,150,""],[369,71,75,140,"KKR"],[417,74,75,140,"SRH"],[266,74,75,130,"RR"],[657,69,50,120,""],[930,70,75,110,""],[577,72,75,110,"KKR"],[256,68,50,110,"PBKS"],[105,66,50,100,"DC"],[619,75,75,100,""],[490,67,50,100,"SRH"],[640,64,50,100,""],[597,66,50,100,"PBKS"],[560,64,50,100,"DC"],[522,70,75,95,"RR"],[510,67,50,90,"CSK"],[786,69,50,80,""],[647,64,50,75,""],[602,68,50,75,"PBKS"],[547,68,50,75,"MI"],[612,68,50,75,"PBKS"],[645,74,75,75,""],[421,67,50,75,"RR"],[382,71,75,75,"SRH"],[637,79,50,70,""],[585,75,50,65,"DC"],[504,65,50,65,"RR"],[565,62,50,60,"PBKS"],[499,63,50,60,"KKR"],[769,67,50,55,""],[508,72,50,55,"KKR"],[379,75,50,55,""],[372,63,50,50,"RR"],[622,76,50,50,""],[896,65,50,50,""],[630,69,50,50,""],[652,64,50,50,""],[360,63,50,50,"RCB"],[185,70,50,50,"CSK"],[663,65,50,50,""],[524,65,50,50,"CSK"],[590,63,50,50,"DC"],[402,74,50,50,"SRH"],[658,65,50,50,"SRH"],[296,66,50,50,"SRH"],[614,65,50,50,"KKR"],[307,61,30,50,"RR"],[483,65,50,50,"DC"],[680,65,50,50,""],[659,64,30,40,""],[885,64,30,40,""],[684,63,30,30,"MI"],[484,61,30,30,"SRH"],[428,63,30,30,"RR"],[686,63,30,30,""],[642,63,30,30,"RCB"],[893,63,30,25,""],[610,61,30,25,"PBKS"],[620,60,30,20,""],[644,59,30,20,""],[942,59,30,20,""],[566,59,30,20,"MI"],[940,59,30,20,""],[563,61,30,20,"MI"],[931,59,30,20,""],[667,59,30,20,""],[927,59,30,20,""],[901,59,30,20,""],[681,59,30,20,""],[625,67,30,20,""],[648,58,30,20,""],[890,59,30,20,""],[939,59,30,20,"CSK"],[636,58,30,20,"PBKS"],[675,59,30,20,""],[914,59,30,20,"CSK"],[646,66,30,20,""],[432,59,30,20,"SRH"],[632,74,30,20,""],[653,59,30,20,""],[523,59,30,20,"CSK"],[641,65,30,20,""],[618,59,30,20,"RR"],[830,59,30,20,""],[376,59,30,20,"RR"],[721,59,30,20,""],[627,76,30,20,"MI"],[631,71,30,20,""],[582,59,30,20,"CSK"],[129,64,30,20,"MI"],[922,59,30,20,""],[660,59,30,20,""],[573,60,30,20,"SRH"],[938,59,30,20,""],[638,65,30,20,""],[943,59,30,20,""],[540,60,30,20,"MI"],[898,59,30,20,""],[601,60,30,20,"DC"],[635,64,30,20,""],[436,59,30,20,"PBKS"],[813,59,30,20,""],[639,64,30,20,""],[941,59,30,20,""],[651,69,30,20,""],[705,59,30,20,""],[485,59,30,20,""],[586,59,30,20,"DC"],[842,59,30,20,""],[899,59,30,20,""]]},"2023":{"mode":"mini","purse":4000,"teams":["CSK","DC","GT","KKR","LSG","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[54,1600],[472,1400],[47,1200],[528,800],[231,675],[574,600],[536,400],[545,190],[662,150],[619,100],[637,70],[630,50],[586,20]],"DC":[[404,900],[519,750],[568,650],[269,650],[188,625],[534,525],[594,420],[500,280],[452,200],[451,200],[585,65],[590,50],[680,50],[601,20],[436,20]],"GT":[[434,1500],[475,1500],[412,900],[514,800],[377,625],[643,320],[349,300],[626,260],[548,240],[22,190],[437,170],[417,140],[686,30],[636,20],[635,20]],"KKR":[[363,1200],[471,800],[543,800],[607,800],[341,600],[250,200],[280,150],[508,55],[563,20]],"LSG":[[381,1700],[502,1000],[448,920],[454,825],[505,750],[388,675],[427,575],[569,400],[510,90],[663,50],[625,20],[653,20],[376,20],[627,20]],"MI":[[82,1600],[447,1525],[611,825],[516,800],[334,800],[624,170],[597,100],[684,30],[667,20],[646,20]],"PBKS":[[555,1150],[492,925],[596,900],[56,825],[481,525],[558,400],[559,380],[612,75],[565,60],[379,55],[622,50],[681,20],[632,20]],"RCB":[[20,1500],[330,1100],[339,1075],[606,1075],[576,775],[312,700],[491,700],[37,550],[603,340],[587,240],[525,200],[522,95],[185,50],[642,30],[620,20]],"RR":[[386,1400],[443,1000],[537,850],[431,800],[571,775],[391,650],[170,500],[575,400],[553,380],[535,260],[645,75],[675,20],[641,20],[618,20]],"SRH":[[493,875],[486,850],[530,650],[317,420],[592,420],[579,400],[580,400],[482,400],[617,400],[608,260],[616,150],[652,50]]},"pool":[542,668,477,541,669,285,511,389,664,515,411,661,729,699,119,609,429,689,672,690,467,595,301,605,693,433,698,591,582,588,945,946,809,633,105,146,703,9,266,688,256,504,383,687,621,52,629,666,673,255,523,915,691,817,936,566,939,685,704,506,770,754,679,444,671,702,660,697,911,701,694,717,944,695,677,465,771,740,483,683],"pl":[[54,90,200,0,"CSK"],[472,88,200,0,"CSK"],[47,79,100,0,"CSK"],[528,90,200,0,"CSK"],[231,79,100,0,"CSK"],[574,84,150,0,"CSK"],[536,80,100,0,"CSK"],[545,79,100,0,"CSK"],[662,66,50,0,"CSK"],[619,75,75,0,"CSK"],[637,78,100,0,"CSK"],[630,67,50,0,"CSK"],[586,60,30,0,"CSK"],[404,90,200,0,"DC"],[519,88,200,0,"DC"],[568,81,100,0,"DC"],[269,83,150,0,"DC"],[188,83,150,0,"DC"],[534,83,150,0,"DC"],[594,78,100,0,"DC"],[500,79,100,0,"DC"],[452,83,150,0,"DC"],[451,79,100,0,"DC"],[585,74,75,0,"DC"],[590,64,50,0,"DC"],[680,61,30,0,"DC"],[601,59,30,0,"DC"],[436,61,30,0,"DC"],[434,89,200,0,"GT"],[475,93,200,0,"GT"],[412,84,150,0,"GT"],[514,87,150,0,"GT"],[377,87,150,0,"GT"],[643,77,100,0,"GT"],[349,79,100,0,"GT"],[626,71,75,0,"GT"],[548,75,75,0,"GT"],[22,72,75,0,"GT"],[437,73,75,0,"GT"],[417,66,50,0,"GT"],[686,76,100,0,"GT"],[636,58,30,0,"GT"],[635,62,50,0,"GT"],[363,91,200,0,"KKR"],[471,85,150,0,"KKR"],[543,85,150,0,"KKR"],[607,81,100,0,"KKR"],[341,87,150,0,"KKR"],[250,84,150,0,"KKR"],[280,77,100,0,"KKR"],[508,70,75,0,"KKR"],[563,61,30,0,"KKR"],[381,93,200,0,"LSG"],[502,90,200,0,"LSG"],[448,82,150,0,"LSG"],[454,88,200,0,"LSG"],[505,83,150,0,"LSG"],[388,87,150,0,"LSG"],[427,83,150,0,"LSG"],[569,83,150,0,"LSG"],[510,71,75,0,"LSG"],[663,76,100,0,"LSG"],[625,66,50,0,"LSG"],[653,58,30,0,"LSG"],[376,59,30,0,"LSG"],[627,76,100,0,"LSG"],[82,81,100,0,"MI"],[447,85,150,0,"MI"],[611,85,150,0,"MI"],[516,76,100,0,"MI"],[334,85,150,0,"MI"],[624,79,100,0,"MI"],[597,71,75,0,"MI"],[684,64,50,0,"MI"],[667,61,30,0,"MI"],[646,64,50,0,"MI"],[555,89,200,0,"PBKS"],[492,90,200,0,"PBKS"],[596,76,100,0,"PBKS"],[56,87,150,0,"PBKS"],[481,85,150,0,"PBKS"],[558,83,150,0,"PBKS"],[559,75,75,0,"PBKS"],[612,67,50,0,"PBKS"],[565,63,50,0,"PBKS"],[379,73,75,0,"PBKS"],[622,74,75,0,"PBKS"],[681,65,50,0,"PBKS"],[632,73,75,0,"PBKS"],[20,82,150,0,"RCB"],[330,92,200,0,"RCB"],[339,92,200,0,"RCB"],[606,88,200,0,"RCB"],[576,87,150,0,"RCB"],[312,88,200,0,"RCB"],[491,81,100,0,"RCB"],[37,87,150,0,"RCB"],[603,70,75,0,"RCB"],[587,78,100,0,"RCB"],[525,73,75,0,"RCB"],[522,70,75,0,"RCB"],[185,67,50,0,"RCB"],[642,62,50,0,"RCB"],[620,61,30,0,"RCB"],[386,92,200,0,"RR"],[443,91,200,0,"RR"],[537,88,200,0,"RR"],[431,87,150,0,"RR"],[571,82,150,0,"RR"],[391,89,200,0,"RR"],[170,85,150,0,"RR"],[575,77,100,0,"RR"],[553,75,75,0,"RR"],[535,67,50,0,"RR"],[645,74,75,0,"RR"],[675,67,50,0,"RR"],[641,64,50,0,"RR"],[618,59,30,0,"RR"],[493,84,150,0,"SRH"],[486,90,200,0,"SRH"],[530,83,150,0,"SRH"],[317,83,150,0,"SRH"],[592,77,100,0,"SRH"],[579,74,75,0,"SRH"],[580,71,75,0,"SRH"],[482,78,100,0,"SRH"],[617,81,100,0,"SRH"],[608,76,100,0,"SRH"],[616,66,50,0,"SRH"],[652,65,50,0,"SRH"],[542,84,150,1850,"CSK"],[668,93,200,1750,""],[477,89,200,1625,"RR"],[541,81,100,1600,"SRH"],[669,80,100,1325,""],[285,80,100,825,"PBKS"],[511,76,100,600,"KKR"],[389,84,150,575,"LSG"],[664,74,75,550,""],[515,88,200,525,"RCB"],[411,79,100,460,""],[661,77,100,440,""],[729,76,100,320,""],[699,71,75,260,""],[119,70,75,240,"LSG"],[609,71,75,200,"PBKS"],[429,71,75,200,"SRH"],[689,80,100,200,""],[672,73,75,190,""],[690,71,75,180,"PBKS"],[467,76,100,150,"RCB"],[595,67,50,150,"PBKS"],[301,78,100,150,"KKR"],[605,70,75,120,"DC"],[693,64,50,100,""],[433,70,75,100,""],[698,70,75,100,""],[591,70,75,100,"RCB"],[582,64,50,90,"CSK"],[588,73,75,75,"MI"],[945,68,50,70,""],[946,68,50,60,""],[809,68,50,60,""],[633,68,50,60,"PBKS"],[105,64,50,50,"KKR"],[146,70,50,50,"DC"],[703,65,50,50,""],[9,67,50,50,"DC"],[266,69,50,50,"MI"],[688,65,50,50,""],[256,62,50,50,"DC"],[504,65,50,50,"MI"],[383,80,50,50,"DC"],[687,75,50,50,""],[621,66,50,50,"PBKS"],[52,62,50,50,"MI"],[629,66,50,50,"SRH"],[666,71,50,50,""],[673,72,30,45,""],[255,62,30,40,""],[523,63,30,30,"CSK"],[915,63,30,25,""],[691,59,30,20,""],[817,59,30,20,""],[936,59,30,20,""],[566,61,30,20,"MI"],[939,59,30,20,"CSK"],[685,57,30,20,""],[704,59,30,20,""],[506,59,30,20,"RCB"],[770,59,30,20,""],[754,59,30,20,""],[679,59,30,20,""],[444,67,30,20,"MI"],[671,68,30,20,""],[702,58,30,20,""],[660,63,30,20,"PBKS"],[697,59,30,20,""],[911,59,30,20,""],[701,59,30,20,""],[694,59,30,20,""],[717,59,30,20,""],[944,59,30,20,""],[695,59,30,20,""],[677,70,30,20,""],[465,59,30,20,""],[771,59,30,20,""],[740,59,30,20,""],[483,59,30,20,"SRH"],[683,62,30,20,"MI"]]},"2024":{"mode":"mini","purse":3500,"teams":["CSK","DC","GT","KKR","LSG","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[54,1600],[472,1400],[47,1200],[528,800],[574,600],[536,400],[545,190],[637,70],[809,60],[105,50],[817,20],[631,20],[651,20],[586,20]],"DC":[[460,1600],[404,900],[519,750],[568,650],[269,650],[188,625],[664,550],[534,525],[452,200],[585,65],[9,50],[524,50],[590,50]],"GT":[[475,1500],[412,900],[514,800],[377,625],[661,440],[349,300],[654,300],[626,260],[302,240],[429,200],[22,190],[437,170],[417,140],[383,50],[686,30],[636,20],[635,20]],"KKR":[[426,1225],[363,1200],[471,800],[543,800],[607,800],[341,600],[633,60],[508,55],[563,20],[677,20]],"LSG":[[381,1700],[541,1600],[448,920],[454,825],[388,675],[427,575],[569,400],[628,200],[510,90],[146,50],[687,50],[673,45],[625,20],[721,20],[627,20],[683,20]],"MI":[[82,1600],[447,1525],[368,1200],[611,825],[334,800],[634,300],[624,170],[52,50],[684,30],[671,20],[717,20],[483,20]],"PBKS":[[542,1850],[555,1150],[492,925],[56,825],[538,675],[481,525],[558,400],[559,380],[612,75],[565,60],[379,55],[666,50],[255,40],[681,20],[632,20],[740,20]],"RCB":[[20,1500],[330,1100],[312,700],[491,700],[37,550],[603,340],[729,320],[672,190],[522,95],[185,50],[642,30],[620,20],[704,20]],"RR":[[386,1400],[443,1000],[527,1000],[537,850],[431,800],[391,650],[170,500],[575,400],[553,380],[703,50],[675,20],[641,20]],"SRH":[[493,875],[486,850],[285,825],[530,650],[515,525],[317,420],[592,420],[579,400],[482,400],[617,400],[608,260],[616,150],[504,50],[566,20],[702,20],[701,20]]},"pool":[407,422,647,339,548,716,707,411,500,596,727,457,511,722,250,712,595,643,732,804,478,669,439,745,720,814,525,489,507,451,706,266,490,560,512,606,557,929,709,708,580,711,594,119,714,605,655,741,934,615,719,737,948,667,734,723,921,736,715,950,638,540,517,799,724,639,932,421,465,949,710,951],"pl":[[54,93,200,0,"CSK"],[472,88,200,0,"CSK"],[47,78,100,0,"CSK"],[528,88,200,0,"CSK"],[574,86,150,0,"CSK"],[536,83,150,0,"CSK"],[545,76,100,0,"CSK"],[637,78,100,0,"CSK"],[809,68,50,0,"CSK"],[105,73,75,0,"CSK"],[817,59,30,0,"CSK"],[631,71,75,0,"CSK"],[651,68,50,0,"CSK"],[586,67,50,0,"CSK"],[460,89,200,0,"DC"],[404,90,200,0,"DC"],[519,75,75,0,"DC"],[568,78,100,0,"DC"],[269,84,150,0,"DC"],[188,86,150,0,"DC"],[664,73,75,0,"DC"],[534,81,100,0,"DC"],[452,82,150,0,"DC"],[585,69,50,0,"DC"],[9,75,75,0,"DC"],[524,65,50,0,"DC"],[590,64,50,0,"DC"],[475,93,200,0,"GT"],[412,81,100,0,"GT"],[514,89,200,0,"GT"],[377,88,200,0,"GT"],[661,77,100,0,"GT"],[349,78,100,0,"GT"],[654,78,100,0,"GT"],[626,69,50,0,"GT"],[302,68,50,0,"GT"],[429,68,50,0,"GT"],[22,74,75,0,"GT"],[437,66,50,0,"GT"],[417,74,75,0,"GT"],[383,80,100,0,"GT"],[686,77,100,0,"GT"],[636,58,30,0,"GT"],[635,66,50,0,"GT"],[426,86,150,0,"KKR"],[363,90,200,0,"KKR"],[471,85,150,0,"KKR"],[543,87,150,0,"KKR"],[607,83,150,0,"KKR"],[341,84,150,0,"KKR"],[633,68,50,0,"KKR"],[508,77,100,0,"KKR"],[563,62,50,0,"KKR"],[677,71,75,0,"KKR"],[381,84,150,0,"LSG"],[541,91,200,0,"LSG"],[448,87,150,0,"LSG"],[454,88,200,0,"LSG"],[388,79,100,0,"LSG"],[427,76,100,0,"LSG"],[569,84,150,0,"LSG"],[628,76,100,0,"LSG"],[510,74,75,0,"LSG"],[146,74,75,0,"LSG"],[687,76,100,0,"LSG"],[673,73,75,0,"LSG"],[625,67,50,0,"LSG"],[721,69,50,0,"LSG"],[627,66,50,0,"LSG"],[683,61,30,0,"LSG"],[82,81,100,0,"MI"],[447,88,200,0,"MI"],[368,91,200,0,"MI"],[611,83,150,0,"MI"],[334,90,200,0,"MI"],[634,71,75,0,"MI"],[624,79,100,0,"MI"],[52,80,100,0,"MI"],[684,64,50,0,"MI"],[671,68,50,0,"MI"],[717,58,30,0,"MI"],[483,58,30,0,"MI"],[542,88,200,0,"PBKS"],[555,90,200,0,"PBKS"],[492,83,150,0,"PBKS"],[56,84,150,0,"PBKS"],[538,80,100,0,"PBKS"],[481,83,150,0,"PBKS"],[558,81,100,0,"PBKS"],[559,77,100,0,"PBKS"],[612,72,75,0,"PBKS"],[565,77,100,0,"PBKS"],[379,68,50,0,"PBKS"],[666,70,75,0,"PBKS"],[255,62,50,0,"PBKS"],[681,63,50,0,"PBKS"],[632,71,75,0,"PBKS"],[740,58,30,0,"PBKS"],[20,89,200,0,"RCB"],[330,92,200,0,"RCB"],[312,88,200,0,"RCB"],[491,86,150,0,"RCB"],[37,77,100,0,"RCB"],[603,68,50,0,"RCB"],[729,82,150,0,"RCB"],[672,67,50,0,"RCB"],[522,70,75,0,"RCB"],[185,68,50,0,"RCB"],[642,63,50,0,"RCB"],[620,58,30,0,"RCB"],[704,59,30,0,"RCB"],[386,90,200,0,"RR"],[443,89,200,0,"RR"],[527,90,200,0,"RR"],[537,85,150,0,"RR"],[431,87,150,0,"RR"],[391,88,200,0,"RR"],[170,86,150,0,"RR"],[575,84,150,0,"RR"],[553,72,75,0,"RR"],[703,65,50,0,"RR"],[675,65,50,0,"RR"],[641,64,50,0,"RR"],[493,82,150,0,"SRH"],[486,83,150,0,"SRH"],[285,77,100,0,"SRH"],[530,82,150,0,"SRH"],[515,87,150,0,"SRH"],[317,84,150,0,"SRH"],[592,76,100,0,"SRH"],[579,75,75,0,"SRH"],[482,79,100,0,"SRH"],[617,75,75,0,"SRH"],[608,72,75,0,"SRH"],[616,69,50,0,"SRH"],[504,73,75,0,"SRH"],[566,60,30,0,"SRH"],[702,58,30,0,"SRH"],[701,59,30,0,"SRH"],[407,85,150,2475,"KKR"],[422,79,100,2050,"KKR"],[647,76,100,1400,"RR"],[339,88,200,1175,"RCB"],[548,80,100,1150,"GT"],[716,78,100,1000,""],[707,73,75,840,""],[411,79,100,800,"DC"],[500,81,100,740,"DC"],[596,75,75,740,"PBKS"],[727,82,150,720,""],[457,89,200,680,""],[511,72,75,640,"GT"],[722,79,100,580,""],[250,77,100,580,"KKR"],[712,76,100,500,""],[595,68,50,500,"MI"],[643,73,75,500,"GT"],[732,74,75,480,""],[804,77,100,460,""],[478,76,100,420,"DC"],[669,71,75,400,"SRH"],[439,79,100,400,"KKR"],[745,74,75,360,""],[720,70,75,240,"DC"],[814,73,75,220,""],[525,74,75,200,"RCB"],[489,70,75,200,"KKR"],[507,72,75,200,"SRH"],[451,70,75,200,"DC"],[706,78,100,180,""],[266,65,50,160,"LSG"],[490,69,50,150,"KKR"],[560,66,50,150,"RCB"],[512,70,75,150,"DC"],[606,78,100,150,"RCB"],[557,69,50,100,"RR"],[929,69,50,100,""],[709,64,50,100,""],[708,70,75,75,""],[580,63,50,60,"SRH"],[711,69,50,50,""],[594,64,50,50,"DC"],[119,63,50,50,"DC"],[714,70,50,50,""],[605,65,50,50,"GT"],[655,61,30,50,"MI"],[741,61,30,40,""],[934,59,30,20,""],[615,61,30,20,"CSK"],[719,64,30,20,""],[737,59,30,20,""],[948,59,30,20,""],[667,61,30,20,"MI"],[734,59,30,20,""],[723,71,30,20,""],[921,59,30,20,""],[736,59,30,20,""],[715,64,30,20,""],[950,59,30,20,""],[638,63,30,20,"MI"],[540,59,30,20,"KKR"],[517,59,30,20,"SRH"],[799,59,30,20,""],[724,59,30,20,""],[639,62,30,20,"SRH"],[932,59,30,20,""],[421,60,30,20,"SRH"],[465,64,30,20,"LSG"],[949,59,30,20,""],[710,59,30,20,""],[951,59,30,20,""]]},"2025":{"mode":"mega","purse":12000,"teams":["CSK","DC","GT","KKR","LSG","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[54,1800],[574,1800],[656,1300],[536,1200],[47,400]],"DC":[[404,1650],[452,1325],[655,1000],[674,400]],"GT":[[475,1800],[514,1650],[635,850],[412,400],[596,400]],"KKR":[[508,1300],[363,1200],[341,1200],[543,1200],[649,400],[638,400]],"LSG":[[541,2100],[721,1100],[569,1100],[625,400],[627,400]],"MI":[[368,1800],[434,1635],[334,1635],[82,1630],[624,800]],"PBKS":[[639,550],[565,400]],"RCB":[[20,2100],[593,1100],[643,500]],"RR":[[386,1800],[575,1800],[675,1400],[553,1400],[537,1100],[402,400]],"SRH":[[515,2300],[422,1800],[530,1400],[457,1400],[702,600]]},"pool":[460,426,607,558,391,443,381,516,576,431,491,407,689,447,632,448,317,492,482,377,686,502,170,527,472,726,555,620,339,664,349,592,568,586,619,669,540,454,715,606,729,784,534,637,579,330,671,471,706,723,752,388,737,269,486,626,481,493,719,611,716,767,763,560,677,467,711,712,542,587,795,383,608,571,312,652,616,489,545,528,612,665,654,633,682,427,522,732,673,105,559,755,718,629,500,651,667,692,925,696,761,417,765,821,266,524,746,707,483,641,722,764,703,628,9,437,759,768,733,720,119,777,672,731,617,727,745,953,185,369,465,751,563,772,757,683,780,817,615,952,743,603,684,734,927,769,758,681,849,636,748,826,762,577,924,506,650,770,830,736,754,947,504,679,631,778,809,590,749,836,623,662,808,394,744,694,421,753,949,750,747,933],"pl":[[54,93,200,0,"CSK"],[574,90,200,0,"CSK"],[656,91,200,0,"CSK"],[536,88,200,0,"CSK"],[47,74,75,0,"CSK"],[404,92,200,0,"DC"],[452,90,200,0,"DC"],[655,80,100,0,"DC"],[674,75,75,0,"DC"],[475,91,200,0,"GT"],[514,88,200,0,"GT"],[635,83,150,0,"GT"],[412,76,100,0,"GT"],[596,73,75,0,"GT"],[508,81,100,0,"KKR"],[363,90,200,0,"KKR"],[341,91,200,0,"KKR"],[543,90,200,0,"KKR"],[649,82,150,0,"KKR"],[638,76,100,0,"KKR"],[541,93,200,0,"LSG"],[721,84,150,0,"LSG"],[569,87,150,0,"LSG"],[625,77,100,0,"LSG"],[627,74,75,0,"LSG"],[368,93,200,0,"MI"],[434,87,150,0,"MI"],[334,91,200,0,"MI"],[82,85,150,0,"MI"],[624,83,150,0,"MI"],[639,85,150,0,"PBKS"],[565,80,100,0,"PBKS"],[20,92,200,0,"RCB"],[593,88,200,0,"RCB"],[643,79,100,0,"RCB"],[386,89,200,0,"RR"],[575,90,200,0,"RR"],[675,79,100,0,"RR"],[553,85,150,0,"RR"],[537,77,100,0,"RR"],[402,83,150,0,"RR"],[515,93,200,0,"SRH"],[422,90,200,0,"SRH"],[530,91,200,0,"SRH"],[457,92,200,0,"SRH"],[702,77,100,0,"SRH"],[460,89,200,2700,"DC"],[426,86,150,2675,"KKR"],[607,90,200,2375,"KKR"],[558,88,200,1800,"PBKS"],[391,92,200,1800,"RR"],[443,83,150,1575,"RR"],[381,82,150,1400,"LSG"],[516,77,100,1250,"MI"],[576,79,100,1250,"RCB"],[431,90,200,1250,"RR"],[491,90,200,1225,"RCB"],[407,84,150,1175,"KKR"],[689,87,150,1150,"KKR"],[447,83,150,1125,"MI"],[632,78,100,1100,"PBKS"],[448,88,200,1100,"LSG"],[317,84,150,1075,"SRH"],[492,82,150,1075,"PBKS"],[482,86,150,1075,"SRH"],[377,89,200,1000,"GT"],[686,86,150,1000,"GT"],[502,83,150,975,"RR"],[170,85,150,975,"RR"],[527,89,200,950,"RR"],[472,82,150,925,"CSK"],[726,87,150,900,"DC"],[555,81,100,875,"PBKS"],[620,70,75,800,"RCB"],[339,86,150,800,"PBKS"],[664,80,100,800,"DC"],[349,78,100,750,"GT"],[592,72,75,700,"SRH"],[568,78,100,650,"DC"],[586,86,150,650,"CSK"],[619,84,150,625,"CSK"],[669,73,75,625,"DC"],[540,76,100,600,"DC"],[454,83,150,575,"LSG"],[715,76,100,525,"MI"],[606,78,100,525,"SRH"],[729,84,150,525,"RCB"],[784,78,100,480,""],[534,81,100,480,"DC"],[637,83,150,440,"CSK"],[579,78,100,420,"SRH"],[330,82,150,420,"RCB"],[671,72,75,420,"MI"],[471,71,75,420,"KKR"],[706,80,100,400,"CSK"],[723,78,100,380,"PBKS"],[752,86,150,380,""],[388,71,75,360,"LSG"],[737,66,50,340,"MI"],[269,74,75,340,"DC"],[486,72,75,340,"SRH"],[626,68,50,320,"GT"],[481,79,100,320,"PBKS"],[493,68,50,320,"SRH"],[719,73,75,300,"KKR"],[611,75,75,300,"MI"],[716,72,75,280,"GT"],[767,70,75,260,""],[763,78,100,260,""],[560,79,100,260,"KKR"],[677,71,75,260,"KKR"],[467,77,100,240,"RR"],[711,72,75,240,"GT"],[712,75,75,240,"MI"],[542,78,100,240,"PBKS"],[587,72,75,240,"SRH"],[795,72,75,220,""],[383,80,100,220,"GT"],[608,69,50,200,"SRH"],[571,66,50,200,"LSG"],[312,81,100,200,"RCB"],[652,72,75,200,"SRH"],[616,68,50,200,"SRH"],[489,69,50,200,"RCB"],[545,70,75,200,"CSK"],[528,75,75,200,"CSK"],[612,73,75,200,"PBKS"],[665,66,50,200,"KKR"],[654,71,75,200,"GT"],[633,75,75,180,"KKR"],[682,69,50,180,"RCB"],[427,69,50,170,"LSG"],[522,72,75,170,"RCB"],[732,71,75,160,"MI"],[673,74,75,160,"LSG"],[105,71,75,150,"CSK"],[559,77,100,150,"PBKS"],[755,63,50,150,""],[718,64,50,150,"MI"],[629,67,50,150,"MI"],[500,66,50,150,"RR"],[651,67,50,150,"CSK"],[667,67,50,130,"LSG"],[692,68,50,130,"PBKS"],[925,68,50,125,""],[696,71,75,120,"MI"],[761,76,100,120,""],[417,69,50,120,"GT"],[765,76,100,110,""],[821,67,50,100,""],[266,66,50,100,"SRH"],[524,65,50,100,"DC"],[746,75,75,100,""],[707,62,50,95,"CSK"],[483,62,50,95,"MI"],[641,66,50,80,"RR"],[722,65,50,80,"RR"],[764,63,50,80,""],[703,65,50,75,"RR"],[628,63,50,75,"LSG"],[9,72,75,75,"DC"],[437,63,50,75,"GT"],[759,66,50,75,""],[768,65,50,75,""],[733,61,30,75,"DC"],[720,66,50,75,"LSG"],[119,62,50,75,"KKR"],[777,65,50,75,""],[672,63,50,75,"RCB"],[731,61,30,75,"LSG"],[617,64,50,75,"SRH"],[727,64,50,65,"DC"],[745,64,50,65,"GT"],[953,63,50,55,""],[185,67,50,50,"RCB"],[369,70,50,50,"RR"],[465,69,50,50,"RCB"],[751,75,50,50,""],[563,61,30,40,"KKR"],[772,62,30,40,""],[757,67,30,40,""],[683,61,30,35,"LSG"],[780,59,30,30,""],[817,59,30,30,"CSK"],[615,62,30,30,"SRH"],[952,59,30,30,""],[743,69,30,30,""],[603,59,30,30,"RCB"],[684,60,30,30,"MI"],[734,59,30,30,"LSG"],[927,59,30,30,"MI"],[769,59,30,30,"KKR"],[758,66,30,30,""],[681,60,30,30,"PBKS"],[849,59,30,30,""],[636,59,30,30,"GT"],[748,74,30,30,""],[826,59,30,30,""],[762,59,30,30,"RCB"],[577,59,30,30,"DC"],[924,59,30,30,""],[506,59,30,30,"KKR"],[650,67,30,30,"MI"],[770,59,30,30,"RR"],[830,59,30,30,"RCB"],[736,59,30,30,"GT"],[754,59,30,30,"RCB"],[947,59,30,30,""],[504,68,30,30,"SRH"],[679,59,30,30,"PBKS"],[631,58,30,30,"CSK"],[778,59,30,30,""],[809,59,30,30,"CSK"],[590,59,30,30,"DC"],[749,61,30,30,""],[836,59,30,30,""],[623,59,30,30,"PBKS"],[662,58,30,30,"CSK"],[808,59,30,30,""],[394,59,30,30,"RCB"],[744,58,30,30,""],[694,58,30,30,"CSK"],[421,60,30,30,"MI"],[753,59,30,30,""],[949,59,30,30,"DC"],[750,59,30,30,""],[747,65,30,30,""],[933,59,30,30,""]]},"2026":{"mode":"mini","purse":7000,"teams":["CSK","DC","GT","KKR","LSG","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[574,1800],[386,1800],[536,1200],[686,1000],[534,480],[47,400],[737,340],[634,220],[795,220],[612,200],[755,150],[766,30],[631,30],[808,30],[421,30],[771,30]],"DC":[[404,1650],[381,1400],[452,1325],[407,1175],[482,1075],[655,1000],[664,800],[471,420],[674,400],[723,380],[707,95],[628,75],[369,50],[751,50],[772,40],[817,30],[750,30]],"GT":[[475,1800],[514,1650],[443,1575],[491,1225],[492,1075],[527,950],[635,850],[412,400],[596,400],[493,320],[616,200],[654,200],[667,130],[692,130],[9,75],[437,75],[727,65],[603,30],[736,30],[809,30]],"KKR":[[508,1300],[341,1200],[543,1200],[649,400],[638,400],[719,300],[633,180],[105,150],[500,150],[119,75],[617,75],[563,40]],"LSG":[[460,2700],[541,2100],[721,1100],[377,1000],[502,975],[579,420],[625,400],[627,400],[269,340],[587,240],[608,200],[720,75],[777,75],[615,30],[684,30],[734,30],[748,30],[762,30],[749,30]],"MI":[[368,1800],[434,1635],[334,1635],[82,1630],[431,1250],[472,925],[624,800],[715,525],[729,525],[784,480],[560,260],[545,200],[439,200],[746,100],[760,75],[745,65],[758,30],[504,30],[807,30],[623,30]],"PBKS":[[426,2675],[558,1800],[391,1800],[448,1100],[592,700],[639,550],[671,420],[565,400],[752,380],[773,300],[711,240],[489,200],[682,180],[673,160],[559,150],[483,95],[764,80],[826,30],[778,30],[836,30],[753,30]],"RCB":[[20,2100],[576,1250],[689,1150],[632,1100],[593,1100],[317,1075],[540,600],[454,575],[643,500],[611,300],[767,260],[677,260],[571,200],[732,160],[629,150],[465,50],[780,30]],"RR":[[575,1800],[675,1400],[54,1400],[553,1400],[516,1250],[537,1100],[586,650],[402,400],[714,350],[542,240],[718,150],[765,110],[703,100],[722,80],[683,35],[797,30]],"SRH":[[515,2300],[422,1800],[530,1400],[457,1400],[447,1125],[339,800],[702,600],[761,120],[821,100],[266,100],[759,75],[757,40],[743,30],[774,30],[810,30]]},"pool":[668,656,788,793,555,451,763,794,569,389,607,832,481,812,791,789,827,790,450,811,693,568,887,349,786,782,591,524,501,706,584,606,676,783,614,620,834,388,805,769,814,816,641,713,519,486,436,511,845,644,818,819,820,787,823,802,828,580,829,800,833,835,798,657,590,561,806,799,840,841,792,842,747,843,844,801],"pl":[[574,81,100,0,"CSK"],[386,86,150,0,"RR"],[536,85,150,0,"CSK"],[686,89,200,0,"CSK"],[534,83,150,0,"CSK"],[47,73,75,0,"CSK"],[737,75,75,0,"CSK"],[634,73,75,0,"CSK"],[795,74,75,0,"CSK"],[612,67,50,0,"CSK"],[755,64,50,0,"CSK"],[766,72,75,0,"CSK"],[631,58,30,0,"CSK"],[808,59,30,0,"CSK"],[421,61,30,0,"CSK"],[771,60,30,0,"CSK"],[404,91,200,0,"DC"],[381,88,200,0,"DC"],[452,91,200,0,"DC"],[407,83,150,0,"DC"],[482,88,200,0,"DC"],[655,84,150,0,"DC"],[664,80,100,0,"DC"],[471,73,75,0,"RR"],[674,79,100,0,"DC"],[723,80,100,0,"DC"],[707,65,50,0,"DC"],[628,64,50,0,"DC"],[369,70,75,0,"DC"],[751,76,100,0,"DC"],[772,65,50,0,"DC"],[817,59,30,0,"DC"],[750,59,30,0,"DC"],[475,85,150,0,"GT"],[514,90,200,0,"GT"],[443,89,200,0,"GT"],[491,89,200,0,"GT"],[492,78,100,0,"GT"],[527,90,200,0,"GT"],[635,87,150,0,"GT"],[412,76,100,0,"GT"],[596,76,100,0,"GT"],[493,73,75,0,"GT"],[616,68,50,0,"GT"],[654,77,100,0,"GT"],[667,67,50,0,"GT"],[692,69,50,0,"GT"],[9,67,50,0,"GT"],[437,65,50,0,"GT"],[727,64,50,0,"GT"],[603,59,30,0,"GT"],[736,58,30,0,"GT"],[809,60,30,0,"GT"],[508,78,100,0,"KKR"],[341,91,200,0,"KKR"],[543,91,200,0,"KKR"],[649,82,150,0,"KKR"],[638,73,75,0,"KKR"],[719,74,75,0,"KKR"],[633,78,100,0,"KKR"],[105,72,75,0,"KKR"],[500,66,50,0,"KKR"],[119,62,50,0,"KKR"],[617,65,50,0,"KKR"],[563,62,50,0,"KKR"],[460,83,150,0,"LSG"],[541,94,200,0,"LSG"],[721,78,100,0,"LSG"],[377,76,100,0,"SRH"],[502,84,150,0,"LSG"],[579,81,100,0,"LSG"],[625,81,100,0,"LSG"],[627,77,100,0,"LSG"],[269,82,150,0,"LSG"],[587,69,50,0,"LSG"],[608,75,75,0,"LSG"],[720,66,50,0,"LSG"],[777,65,50,0,"LSG"],[615,65,50,0,"LSG"],[684,59,30,0,"MI"],[734,58,30,0,"LSG"],[748,75,75,0,"LSG"],[762,60,30,0,"LSG"],[749,62,50,0,"LSG"],[368,93,200,0,"MI"],[434,89,200,0,"MI"],[334,92,200,0,"MI"],[82,87,150,0,"MI"],[431,90,200,0,"MI"],[472,83,150,0,"MI"],[624,81,100,0,"MI"],[715,82,150,0,"MI"],[729,84,150,0,"MI"],[784,82,150,0,"MI"],[560,80,100,0,"GT"],[545,76,100,0,"MI"],[439,72,75,0,"LSG"],[746,76,100,0,"MI"],[760,65,50,0,"MI"],[745,64,50,0,"MI"],[758,67,50,0,"MI"],[504,65,50,0,"KKR"],[807,64,50,0,"MI"],[623,59,30,0,"MI"],[426,93,200,0,"PBKS"],[558,92,200,0,"PBKS"],[391,90,200,0,"PBKS"],[448,86,150,0,"PBKS"],[592,79,100,0,"PBKS"],[639,85,150,0,"PBKS"],[671,75,75,0,"PBKS"],[565,84,150,0,"PBKS"],[752,86,150,0,"PBKS"],[773,75,75,0,"PBKS"],[711,73,75,0,"PBKS"],[489,73,75,0,"PBKS"],[682,69,50,0,"PBKS"],[673,68,50,0,"PBKS"],[559,78,100,0,"PBKS"],[483,67,50,0,"PBKS"],[764,65,50,0,"PBKS"],[826,59,30,0,"PBKS"],[778,59,30,0,"PBKS"],[836,59,30,0,"PBKS"],[753,69,50,0,"PBKS"],[20,92,200,0,"RCB"],[576,91,200,0,"RCB"],[689,89,200,0,"RCB"],[632,81,100,0,"RCB"],[593,84,150,0,"RCB"],[317,86,150,0,"RCB"],[540,72,75,0,"RCB"],[454,86,150,0,"RCB"],[643,83,150,0,"RCB"],[611,77,100,0,"RCB"],[767,71,75,0,"RCB"],[677,75,75,0,"RCB"],[571,69,50,0,"RCB"],[732,70,75,0,"RCB"],[629,69,50,0,"RCB"],[465,70,75,0,"RCB"],[780,60,30,0,"RCB"],[575,90,200,0,"RR"],[675,82,150,0,"RR"],[54,90,200,0,"CSK"],[553,91,200,0,"RR"],[516,84,150,0,"RR"],[537,77,100,0,"RR"],[586,81,100,0,"RR"],[402,80,100,0,"RR"],[714,79,100,0,"RR"],[542,75,75,0,"CSK"],[718,64,50,0,"RR"],[765,77,100,0,"RR"],[703,78,100,0,"DC"],[722,65,50,0,"RR"],[683,62,50,0,"RR"],[797,59,30,0,"RR"],[515,93,200,0,"SRH"],[422,91,200,0,"SRH"],[530,92,200,0,"SRH"],[457,89,200,0,"SRH"],[447,84,150,0,"SRH"],[339,86,150,0,"SRH"],[702,79,100,0,"SRH"],[761,78,100,0,"SRH"],[821,68,50,0,"SRH"],[266,78,100,0,"SRH"],[759,67,50,0,"SRH"],[757,67,50,0,"SRH"],[743,69,50,0,"SRH"],[774,60,30,0,"SRH"],[810,57,30,0,"SRH"],[668,91,200,2520,"RCB"],[656,88,200,1800,"CSK"],[788,81,100,1420,""],[793,77,100,1420,""],[555,81,100,1300,"RCB"],[451,81,100,920,"DC"],[763,83,150,860,"PBKS"],[794,70,75,840,""],[569,80,100,720,"LSG"],[389,88,200,700,"RR"],[607,80,100,700,"KKR"],[832,79,100,520,""],[481,82,150,520,"SRH"],[812,69,50,440,"PBKS"],[791,79,100,400,""],[789,85,150,300,""],[827,75,75,300,""],[790,71,75,260,""],[450,74,75,240,"CSK"],[811,66,50,220,""],[693,81,100,200,"SRH"],[568,68,50,200,"KKR"],[887,72,75,200,""],[349,69,50,200,"LSG"],[786,82,150,200,"RCB"],[782,73,75,200,""],[591,71,75,200,"PBKS"],[524,68,50,200,"RCB"],[501,69,50,200,"LSG"],[706,75,75,200,"CSK"],[584,72,75,200,"KKR"],[606,75,75,200,"RR"],[676,64,50,150,"PBKS"],[783,69,50,150,""],[614,69,50,150,"RCB"],[620,65,50,100,"LSG"],[834,68,50,100,""],[388,66,50,100,"KKR"],[805,67,50,95,""],[769,67,50,90,"RR"],[814,63,50,90,"GT"],[816,65,50,75,""],[641,67,50,75,"PBKS"],[713,62,50,75,"MI"],[519,70,75,75,"DC"],[486,63,50,75,"CSK"],[436,68,50,75,"DC"],[511,65,50,75,"LSG"],[845,65,50,75,""],[644,63,30,40,"DC"],[818,59,30,30,""],[819,59,30,30,""],[820,59,30,30,""],[787,70,30,30,""],[823,59,30,30,""],[802,59,30,30,""],[828,59,30,30,""],[580,58,30,30,"GT"],[829,59,30,30,""],[800,59,30,30,""],[833,59,30,30,""],[835,59,30,30,""],[798,68,30,30,""],[657,59,30,30,"CSK"],[590,59,30,30,"PBKS"],[561,59,30,30,"KKR"],[806,58,30,30,""],[799,72,30,30,"KKR"],[840,59,30,30,""],[841,59,30,30,""],[792,65,30,30,""],[842,59,30,30,"DC"],[747,66,30,30,"MI"],[843,59,30,30,""],[844,59,30,30,""],[801,68,30,30,""]]},"2027":{"mode":"mini","purse":4500,"teams":["CSK","DC","GT","KKR","LSG","MI","PBKS","RCB","RR","SRH"],"ret":{"CSK":[[574,1800],[386,1800],[788,1420],[536,1200],[686,1000],[555,600],[481,520],[737,340],[827,300],[634,220],[795,220],[693,200],[755,150],[436,75],[766,30],[631,30],[808,30],[421,30],[771,30]],"DC":[[404,1650],[460,1500],[381,1400],[655,1000],[794,840],[664,800],[723,380],[349,200],[591,200],[524,200],[707,95],[519,75],[751,50],[772,40],[757,40],[750,30]],"GT":[[475,1800],[514,1650],[443,1575],[491,1225],[492,1075],[527,950],[635,850],[389,700],[339,400],[412,400],[493,320],[616,200],[654,200],[584,200],[667,130],[753,100],[769,90],[437,75],[727,65],[603,30],[736,30],[809,30]],"KKR":[[668,1800],[508,1300],[341,1200],[543,1200],[649,400],[638,400],[719,300],[786,200],[633,180],[500,150],[614,150],[119,75],[563,40],[580,30],[657,30],[840,30],[813,30]],"LSG":[[541,2100],[452,1325],[721,1100],[763,860],[579,420],[625,400],[627,400],[269,340],[790,260],[542,240],[587,240],[811,220],[608,200],[615,30],[684,30],[734,30],[748,30],[749,30]],"MI":[[558,1800],[368,1800],[334,1635],[82,1630],[624,800],[715,525],[729,525],[560,260],[545,200],[439,200],[388,100],[746,100],[760,75],[758,30],[807,30],[623,30]],"PBKS":[[426,2675],[434,1800],[391,1800],[448,1100],[592,700],[639,550],[812,440],[565,400],[752,380],[789,300],[711,240],[682,180],[673,160],[559,150],[692,130],[483,95],[764,80],[826,30],[778,30]],"RCB":[[20,2100],[576,1250],[689,1150],[632,1100],[593,1100],[317,1075],[607,700],[540,600],[454,575],[643,500],[611,300],[677,260],[571,200],[782,200],[732,160],[629,150],[816,75],[780,30],[828,30],[842,30]],"RR":[[575,1800],[675,1400],[54,1400],[553,1400],[516,1250],[377,800],[569,720],[402,400],[714,350],[700,200],[765,110],[703,100],[814,90],[722,80],[720,75],[818,30],[787,30],[797,30],[801,30]],"SRH":[[515,2300],[422,1800],[530,1400],[447,1125],[702,600],[482,500],[534,480],[612,200],[783,150],[761,120],[821,100],[743,30],[774,30],[829,30],[798,30],[799,30],[792,30],[810,30]]},"pool":[656,847,965,972,1109,477,976,977,958,671,1002,985,431,846,472,708,620,568,502,805,586,674,962,857,706,537,716,512,596,735,628,266,865,961,815,486,731,974,471,967,644,1042,901,971,823,1085,825,921,1052,1007,980,803,947,983,1019,835,793,969,957,1003,970,1106,806,1065,964,993,1100,683],"pl":[[574,79,100,0,"CSK"],[386,87,150,0,"CSK"],[788,81,100,0,"CSK"],[536,86,150,0,"CSK"],[686,90,200,0,"CSK"],[555,72,75,0,"SRH"],[481,69,50,0,"CSK"],[737,80,100,0,"CSK"],[827,75,75,0,"SRH"],[634,72,75,0,"CSK"],[795,74,75,0,"CSK"],[693,81,100,0,"CSK"],[755,75,75,0,"CSK"],[436,69,50,0,"CSK"],[766,69,50,0,"CSK"],[631,66,50,0,"CSK"],[808,60,30,0,"CSK"],[421,60,30,0,"CSK"],[771,61,30,0,"CSK"],[404,90,200,0,"DC"],[460,81,100,0,"LSG"],[381,91,200,0,"DC"],[655,78,100,0,"DC"],[794,71,75,0,"DC"],[664,78,100,0,"DC"],[723,80,100,0,"DC"],[349,71,75,0,"DC"],[591,68,50,0,"DC"],[524,79,100,0,"DC"],[707,69,50,0,"DC"],[519,66,50,0,"DC"],[751,68,50,0,"DC"],[772,66,50,0,"DC"],[757,68,50,0,"SRH"],[750,60,30,0,"DC"],[475,89,200,0,"GT"],[514,92,200,0,"GT"],[443,88,200,0,"GT"],[491,90,200,0,"GT"],[492,87,150,0,"GT"],[527,88,200,0,"GT"],[635,88,200,0,"GT"],[389,88,200,0,"GT"],[339,74,75,0,"SRH"],[412,78,100,0,"GT"],[493,82,150,0,"GT"],[616,67,50,0,"GT"],[654,70,75,0,"GT"],[584,72,75,0,"GT"],[667,68,50,0,"GT"],[753,73,75,0,"PBKS"],[769,67,50,0,"GT"],[437,66,50,0,"GT"],[727,65,50,0,"GT"],[603,60,30,0,"GT"],[736,59,30,0,"GT"],[809,60,30,0,"GT"],[668,90,200,0,"KKR"],[508,82,150,0,"KKR"],[341,91,200,0,"KKR"],[543,90,200,0,"KKR"],[649,81,100,0,"KKR"],[638,71,75,0,"KKR"],[719,77,100,0,"KKR"],[786,81,100,0,"KKR"],[633,75,75,0,"KKR"],[500,68,50,0,"KKR"],[614,69,50,0,"KKR"],[119,63,50,0,"KKR"],[563,67,50,0,"KKR"],[580,74,75,0,"KKR"],[657,60,30,0,"KKR"],[840,60,30,0,"KKR"],[813,68,50,0,"KKR"],[541,84,150,0,"LSG"],[452,87,150,0,"DC"],[721,72,75,0,"LSG"],[763,83,150,0,"LSG"],[579,77,100,0,"LSG"],[625,81,100,0,"LSG"],[627,86,150,0,"LSG"],[269,86,150,0,"LSG"],[790,72,75,0,"LSG"],[542,73,75,0,"RR"],[587,69,50,0,"LSG"],[811,66,50,0,"LSG"],[608,74,75,0,"LSG"],[615,63,50,0,"LSG"],[684,59,30,0,"LSG"],[734,58,30,0,"LSG"],[748,68,50,0,"LSG"],[749,72,75,0,"LSG"],[558,90,200,0,"PBKS"],[368,91,200,0,"MI"],[334,85,150,0,"MI"],[82,84,150,0,"MI"],[624,80,100,0,"MI"],[715,80,100,0,"MI"],[729,81,100,0,"MI"],[560,77,100,0,"MI"],[545,75,75,0,"MI"],[439,73,75,0,"MI"],[388,67,50,0,"MI"],[746,78,100,0,"MI"],[760,70,75,0,"MI"],[758,65,50,0,"MI"],[807,64,50,0,"MI"],[623,59,30,0,"MI"],[426,93,200,0,"PBKS"],[434,88,200,0,"MI"],[391,89,200,0,"PBKS"],[448,87,150,0,"PBKS"],[592,80,100,0,"PBKS"],[639,83,150,0,"PBKS"],[812,70,75,0,"PBKS"],[565,85,150,0,"PBKS"],[752,84,150,0,"PBKS"],[789,84,150,0,"PBKS"],[711,72,75,0,"PBKS"],[682,70,75,0,"PBKS"],[673,65,50,0,"PBKS"],[559,73,75,0,"PBKS"],[692,69,50,0,"GT"],[483,67,50,0,"PBKS"],[764,66,50,0,"PBKS"],[826,60,30,0,"PBKS"],[778,60,30,0,"PBKS"],[20,92,200,0,"RCB"],[576,89,200,0,"RCB"],[689,83,150,0,"RCB"],[632,76,100,0,"RCB"],[593,87,150,0,"RCB"],[317,90,200,0,"RCB"],[607,82,150,0,"RCB"],[540,83,150,0,"RCB"],[454,87,150,0,"RCB"],[643,83,150,0,"RCB"],[611,80,100,0,"RCB"],[677,79,100,0,"RCB"],[571,78,100,0,"RCB"],[782,73,75,0,"RCB"],[732,68,50,0,"RCB"],[629,70,75,0,"RCB"],[816,66,50,0,"RCB"],[780,60,30,0,"RCB"],[828,60,30,0,"RCB"],[842,60,30,0,"RCB"],[575,88,200,0,"RR"],[675,86,150,0,"RR"],[54,89,200,0,"RR"],[553,90,200,0,"RR"],[516,91,200,0,"RR"],[377,83,150,0,"LSG"],[569,80,100,0,"RR"],[402,74,75,0,"RR"],[714,80,100,0,"RR"],[700,69,50,0,"RR"],[765,82,150,0,"RR"],[703,77,100,0,"RR"],[814,64,50,0,"RR"],[722,64,50,0,"RR"],[720,67,50,0,"LSG"],[818,60,30,0,"RR"],[787,72,75,0,"RR"],[797,60,30,0,"RR"],[801,70,75,0,"RR"],[515,92,200,0,"SRH"],[422,87,150,0,"SRH"],[530,92,200,0,"SRH"],[447,89,200,0,"SRH"],[702,85,150,0,"SRH"],[482,73,75,0,"DC"],[534,79,100,0,"CSK"],[612,67,50,0,"CSK"],[783,70,75,0,"SRH"],[761,81,100,0,"SRH"],[821,68,50,0,"SRH"],[743,62,50,0,"SRH"],[774,62,50,0,"SRH"],[829,60,30,0,"SRH"],[798,69,50,0,"SRH"],[799,74,75,0,"SRH"],[792,67,50,0,"SRH"],[810,58,30,0,"SRH"],[656,86,200,2800,"KKR"],[847,89,200,2400,""],[965,89,30,1975,""],[972,86,30,1525,""],[1109,86,200,1500,""],[477,85,200,1400,"CSK"],[976,82,200,900,""],[977,81,75,720,""],[958,81,30,640,""],[671,73,30,600,"PBKS"],[1002,79,50,520,""],[985,79,30,520,""],[431,78,200,520,"MI"],[846,78,200,440,""],[472,77,200,400,"MI"],[708,77,200,380,"DC"],[620,70,100,320,"KKR"],[568,68,200,320,"LSG"],[502,75,200,320,"LSG"],[805,76,30,320,"RR"],[586,72,100,320,"RR"],[674,70,40,300,"DC"],[962,74,30,260,""],[857,72,100,200,""],[706,73,200,200,"KKR"],[537,67,200,200,"RR"],[716,67,200,200,"CSK"],[512,72,200,200,"RCB"],[596,66,30,160,"GT"],[735,69,150,150,"RCB"],[628,66,100,100,"DC"],[266,73,100,100,"SRH"],[865,68,100,100,""],[961,68,30,100,""],[815,66,30,80,"KKR"],[486,62,75,75,"KKR"],[731,66,75,75,"LSG"],[974,65,30,65,""],[471,69,50,50,"DC"],[967,60,30,30,""],[644,60,30,30,"CSK"],[1042,60,30,30,""],[901,60,30,30,"DC"],[971,60,30,30,""],[823,60,30,30,"KKR"],[1085,60,30,30,""],[825,60,30,30,"RR"],[921,60,30,30,"SRH"],[1052,60,30,30,""],[1007,60,30,30,""],[980,60,30,30,""],[803,58,30,30,"MI"],[947,60,30,30,"DC"],[983,60,30,30,""],[1019,60,30,30,""],[835,60,30,30,"SRH"],[793,62,30,30,"CSK"],[969,60,30,30,""],[957,60,30,30,""],[1003,60,30,30,""],[970,60,30,30,""],[1106,60,30,30,""],[806,59,30,30,"DC"],[1065,60,30,30,""],[964,60,30,30,""],[993,60,30,30,""],[1100,60,30,30,""],[683,61,30,30,"RR"]]}};

/* ===== js/engine.js =====*/
/* Pure game logic: teams, players, pricing, rules, team rating, season simulation. */
const TEAMS = [
  { id: 'CSK', name: 'Chennai Super Kings', c1: '#f9cd05', c2: '#0b6fc0', ink: '#1a1a1a' },
  { id: 'MI', name: 'Mumbai Indians', c1: '#0a57a8', c2: '#d1ab3e', ink: '#fff' },
  { id: 'RCB', name: 'Royal Challengers Bengaluru', c1: '#d1001f', c2: '#1b1b1b', ink: '#fff' },
  { id: 'KKR', name: 'Kolkata Knight Riders', c1: '#3a225d', c2: '#d4b52c', ink: '#fff' },
  { id: 'SRH', name: 'Sunrisers Hyderabad', c1: '#f7761f', c2: '#222', ink: '#fff' },
  { id: 'DC', name: 'Delhi Capitals', c1: '#1b4fb0', c2: '#ef1c25', ink: '#fff' },
  { id: 'RR', name: 'Rajasthan Royals', c1: '#ea1a85', c2: '#254aa5', ink: '#fff' },
  { id: 'PBKS', name: 'Punjab Kings', c1: '#d71920', c2: '#b9bcc0', ink: '#fff' },
  { id: 'LSG', name: 'Lucknow Super Giants', c1: '#2fb4e8', c2: '#f2c500', ink: '#06202e' },
  { id: 'GT', name: 'Gujarat Titans', c1: '#16295f', c2: '#c8a24a', ink: '#fff' },
  { id: 'DCH', name: 'Deccan Chargers', c1: '#1f4e9c', c2: '#c9c9c9', ink: '#fff' },
  { id: 'PWI', name: 'Pune Warriors India', c1: '#00a0e3', c2: '#13264d', ink: '#fff' },
  { id: 'KTK', name: 'Kochi Tuskers Kerala', c1: '#7a2c8f', c2: '#f39c12', ink: '#fff' },
  { id: 'GL', name: 'Gujarat Lions', c1: '#e8501f', c2: '#f4a900', ink: '#fff' },
  { id: 'RPS', name: 'Rising Pune Supergiant', c1: '#c2185b', c2: '#4a148c', ink: '#fff' },
];
const TEAM_BY_ID = Object.fromEntries(TEAMS.map(t => [t.id, t]));
const ROLE_NAME = { B: 'Batter', W: 'Wicketkeeper', A: 'All-rounder', P: 'Fast Bowler', S: 'Spinner' };
const ROLE_ICON = { B: 'BAT', W: 'WK', A: 'AR', P: 'PACE', S: 'SPIN' };
const SETS = ['Marquee', 'Batters', 'Wicketkeepers', 'All-rounders', 'Fast Bowlers', 'Spinners', 'Uncapped'];
const TRAITS = {
  B: ['Powerplay Basher', 'Anchor', 'Finisher', 'Chase Master', 'Spin Hunter', 'Six Machine'],
  W: ['Keeper-Finisher', 'Power Hitter', 'Top-order Ace', 'Lightning Hands'],
  A: ['Genuine All-rounder', 'Bat-first AR', 'Bowling AR', 'Impact Player', 'Game Changer'],
  P: ['Death Specialist', 'New-ball Swing', 'Yorker King', 'Hit-the-deck', 'Pace Ace'],
  S: ['Mystery Spinner', 'Middle-over Squeeze', 'Wicket-taker', 'Economical', 'Turn Merchant'],
};

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---- players: the roster is fixed, ratings/base prices/sets are per season (applySeason) ---- */
const PLAYERS = Object.entries(ROSTER).map(([id, [n, role, nat]]) => {
  const p = { id: +id, n, role, nat, os: nat !== 'IN', r: 0, base: 30, last: '', u: false, set: '', real: 0 };
  const h = hash('t' + p.id), tr = TRAITS[role];
  p.traits = [tr[h % tr.length], tr[(h >> 5) % tr.length]].filter((v, k, a) => a.indexOf(v) === k);
  return p;
});
const PMAP = Object.fromEntries(PLAYERS.map(p => [p.id, p]));
const CUR_SEASON = { year: 0, ref: 12000 };
const ROLE_SET = { B: 'Batters', W: 'Wicketkeepers', A: 'All-rounders', P: 'Fast Bowlers', S: 'Spinners' };
function applySeason(year) {
  const S = SEASONS[year]; if (!S || CUR_SEASON.year === year) return;
  PLAYERS.forEach(p => { p.r = 0; p.real = 0; p.last = ''; p.set = ROLE_SET[p.role]; });
  S.pl.forEach(([id, r, base, real, last]) => { const p = PMAP[id]; if (p) { p.r = r; p.base = base; p.real = real; p.last = last; } });
  S.pool.map(id => PMAP[id]).filter(Boolean).sort((a, b) => b.r - a.r).slice(0, 6).forEach(p => p.set = 'Marquee');
  CUR_SEASON.year = year; CUR_SEASON.ref = S.purse;
}

function buildQueue(seed, poolIds) {
  const R = rng(seed), out = [], pool = poolIds.map(id => PMAP[id]).filter(Boolean);
  for (const set of SETS) {
    const list = pool.filter(p => p.set === set).map(p => ({ id: p.id, k: p.r + (R() * 12 - 6) }));
    list.sort((a, b) => b.k - a.k); out.push(...list.map(x => x.id));
  }
  return out;
}

/* ---- money (all values in lakh) ---- */
function fmt(l) {
  if (l >= 100) { const c = l / 100; return '₹' + (Number.isInteger(c) ? c : c.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')) + ' Cr'; }
  return '₹' + l + ' L';
}
/* Real IPL bid increment slabs (source: Sportstar/The Hindu, IPL 2025 auction rules)
   ₹5 L   → up to ₹1 Cr
   ₹10 L  → ₹1 Cr to ₹2 Cr
   ₹20 L  → ₹2 Cr to ₹5 Cr
   ₹25 L  → above ₹5 Cr */
const incr = b => b < 100 ? 5 : b < 200 ? 10 : b < 500 ? 20 : 25;
const nextBid = (c, p) => c && c.bidder ? c.bid + incr(c.bid) : p.base;
function fairValue(p, purse) {
  const sc = purse || 12000, curve = (30 + Math.pow(Math.max(0, (p.r - 60) / 37), 2.2) * 2200) * sc / 12000;
  const v = p.real ? 0.3 * curve + 0.7 * p.real * sc / CUR_SEASON.ref : curve;   // anchor on what he really sold for
  return Math.round(v / 5) * 5;
}

/* ---- team helpers (s = room state) ---- */
function tInfo(s, tid) {
  const t = (s.teams || {})[tid] || {};
  const sq = Object.keys(t.sq || {}).map(Number).filter(i => PMAP[i]);
  const pl = sq.map(i => PMAP[i]);
  const roles = { B: 0, W: 0, A: 0, P: 0, S: 0 }; pl.forEach(p => roles[p.role]++);
  return { t, sq, pl, n: sq.length, os: pl.filter(p => p.os).length, roles, purse: t.purse ?? 0 };
}
function canBid(s, tid, p, amount) {
  const st = s.meta.settings, i = tInfo(s, tid);
  if (!i.t.on) return 'Not in this auction';
  if (i.n >= st.maxSquad) return 'Squad full (' + st.maxSquad + ')';
  if (p.os && i.os >= st.maxOS) return 'Overseas limit reached (' + st.maxOS + ')';
  if (i.purse < amount) return 'Not enough purse';
  const need = Math.max(0, st.minSquad - i.n - 1);
  if (i.purse - amount < need * 20) return 'Must keep ₹20L for each remaining min-squad slot';
  return null;
}
const NEED = { B: [5, 7], W: [2, 3], A: [4, 6], P: [5, 7], S: [3, 4] };

/* AI valuation: how much a bot is willing to pay for a player */
function botMax(s, tid, p) {
  const st = s.meta.settings, i = tInfo(s, tid);
  const noise = 0.5 + (hash(tid + ':' + p.id + ':' + s.meta.seed) % 1000) / 1000 * 0.58;       // per bot / per player
  const aggr = 0.9 + (hash(tid + 'a' + s.meta.seed) % 1000) / 1000 * 0.25;                       // bot personality
  const [lo, hi] = NEED[p.role];
  const have = i.roles[p.role];
  const need = have < lo ? 1 + 0.07 * Math.min(3, lo - have) : have >= hi ? 0.55 : 1;
  const slots = Math.max(1, st.minSquad - i.n);
  const cap = Math.min(i.purse - (slots - 1) * 20, (i.purse / slots) * (p.r >= 88 ? 3.4 : 2.6));
  const v = fairValue(p, st.purse) * noise * aggr * need * (st.botLevel || 1);
  return Math.max(p.base, Math.min(cap, v));
}

/* ---- best XI & team rating ---- */
function bestXI(list) {
  const sorted = [...list].sort((a, b) => b.r - a.r), xi = []; let os = 0;
  for (const p of sorted) { if (xi.length >= 11) break; if (p.os && os >= 4) continue; xi.push(p); if (p.os) os++; }
  const out = () => sorted.filter(p => !xi.includes(p));
  const swap = (cand, canRemove) => {
    const osNow = xi.filter(y => y.os).length;
    const rm = [...xi].sort((a, b) => a.r - b.r).find(x => canRemove(x) && (!cand.os || x.os || osNow < 4));
    if (rm) { xi.splice(xi.indexOf(rm), 1, cand); }
  };
  if (xi.length === 11 && !xi.some(p => p.role === 'W')) { const w = out().find(p => p.role === 'W'); if (w) swap(w, x => x.role !== 'W'); }
  const bowl = () => xi.filter(p => 'PSA'.includes(p.role)).length;
  let guard = 0;
  while (xi.length === 11 && bowl() < 5 && guard++ < 4) { const b = out().find(p => 'PSA'.includes(p.role)); if (!b) break; const before = xi.join(); swap(b, x => !'PSA'.includes(x.role) && x.role !== 'W'); if (xi.join() === before) break; }
  return xi.sort((a, b) => b.r - a.r);
}
function teamScore(list, minSquad) {
  const xi = bestXI(list);
  const avg = xi.reduce((a, p) => a + p.r, 0) / 11;
  const rest = list.filter(p => !xi.includes(p)).sort((a, b) => b.r - a.r).slice(0, 5);
  const depth = rest.length ? rest.reduce((a, p) => a + p.r, 0) / rest.length : 0;
  const wk = xi.some(p => p.role === 'W') ? 2.5 : 0, bw = xi.filter(p => 'PSA'.includes(p.role)).length;
  const bal = wk + (bw >= 5 ? 3 : bw >= 4 ? 1.5 : 0) + (xi.some(p => p.role === 'S') ? 1 : 0) + (xi.some(p => p.role === 'P') ? 1 : 0);
  const pen = Math.max(0, minSquad - list.length) * 2;
  return { score: Math.max(0, avg * 0.85 + depth * 0.08 + bal - pen), xi, avg, depth };
}
function verdict(score) {
  return score >= 80 ? 'Dream Team' : score >= 75 ? 'Title Contenders' : score >= 70 ? 'Playoff Material' : score >= 64 ? 'Mid-table Mix' : 'Rebuilding Year';
}

/* ---- season simulation (deterministic from seed so everyone sees the same season) ---- */
function simulateSeason(teams, seed) {
  const R = rng(seed ^ 0x9e3779b9), ids = teams.map(t => t.id), sc = Object.fromEntries(teams.map(t => [t.id, t.score]));
  const pts = Object.fromEntries(ids.map(i => [i, { id: i, w: 0, l: 0, pts: 0, nrr: 0 }]));
  const play = (a, b) => { const pa = 1 / (1 + Math.exp(-(sc[a] - sc[b]) / 5)); return R() < pa ? a : b; };
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) for (let k = 0; k < 2; k++) {
    const w = play(ids[i], ids[j]), l = w === ids[i] ? ids[j] : ids[i];
    pts[w].w++; pts[w].pts += 2; pts[l].l++; const m = R() * 0.5; pts[w].nrr += m; pts[l].nrr -= m;
  }
  const table = Object.values(pts).sort((a, b) => b.pts - a.pts || b.nrr - a.nrr);
  const po = { q1: null, elim: null, q2: null, final: null, champion: null };
  if (table.length >= 4) {
    const [t1, t2, t3, t4] = table.map(x => x.id);
    const q1w = play(t1, t2), q1l = q1w === t1 ? t2 : t1, elw = play(t3, t4), q2w = play(q1l, elw), fw = play(q1w, q2w);
    po.q1 = [t1, t2, q1w]; po.elim = [t3, t4, elw]; po.q2 = [q1l, elw, q2w]; po.final = [q1w, q2w, fw]; po.champion = fw;
  } else if (table.length >= 2) { const [a, b] = table.map(x => x.id); po.final = [a, b, play(a, b)]; po.champion = po.final[2]; }
  return { table, po };
}

/* ===== js/auctions.js =====*/
/* Auction formats & seasons (2008-2027), driven by the real data in js/seasons.js
   (generated from assets/*.csv).  Mega = 2008, 2011, 2014, 2018, 2022, 2025. Everything else was a mini auction.
   Retained = the squad each franchise took into that auction; pool = players who actually went under the hammer. */
const MEGA_YEARS = [2025, 2022, 2018, 2014, 2011, 2008];
const MINI_YEARS = [2027, 2026, 2024, 2023, 2021, 2020, 2019, 2017, 2016, 2015, 2013, 2012, 2010, 2009];
const seasonPurse = y => (SEASONS[y] || SEASONS[2025]).purse;
const teamPlays = (id, year) => !SEASONS[year] || SEASONS[year].teams.includes(id);

/* Resolve a (mode, year) into: lists {teamId:[{id,price}]}, excl (retained ids), pool (ids auctioned),
   deduct (mega retention prices come out of the purse; in minis the squad is already paid for). */
function resolveRetentions(mode, year) {
  applySeason(year);
  const S = SEASONS[year], lists = {}, excl = new Set();
  for (const t of TEAMS.filter(t => teamPlays(t.id, year))) {
    lists[t.id] = (S.ret[t.id] || []).filter(x => PMAP[x[0]]).map(x => ({ id: x[0], price: x[1] }));
    lists[t.id].forEach(x => excl.add(x.id));
  }
  return { lists, excl, pool: S.pool.filter(id => PMAP[id] && !excl.has(id)), missing: [], deduct: S.mode === 'mega' };
}

/* ===== js/trade.js =====*/
/* ============================================================
   TRADE WINDOW + DASHBOARD DATA LAYER
   All data lives in localStorage so both solo and room games work.
   ============================================================ */

/* ---- History ---- */
const HIST_KEY = 'ipl_history';
function historyLoad() { try { return JSON.parse(localStorage.getItem(HIST_KEY)) || []; } catch { return []; } }
function historySave(h) { try { localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(0, 50))); } catch {} }

/* Call this when auction ends (status → done).
   Serialises the minimal data needed to show the dashboard card + run the trade window. */
function saveAuctionToHistory(s) {
  if (!s || !s.meta) return;
  const id = s.meta.code + '_' + (s.meta.startedAt || Date.now());
  const h = historyLoad();
  if (h.some(e => e.id === id)) return id;

  const st = s.meta.settings;
  // Flatten squads: { teamId: { playerId: priceLakh } }
  const squads = {};
  TEAMS.forEach(t => {
    const ts = s.teams[t.id] || {};
    if (ts.on) squads[t.id] = { ...ts.sq };
  });

  h.unshift({
    id,
    code:       s.meta.code,
    solo:       s.meta.solo,
    mode:       s.meta.mode,
    year:       s.meta.year,
    createdAt:  s.meta.startedAt || Date.now(),
    myTeam:     _histMyTeam(s),
    squads,
    owners:     _histOwners(s),
    purses:     Object.fromEntries(TEAMS.map(t => [t.id, (s.teams[t.id] || {}).purse || 0])),
    tradeOpen:  true,
    tradeExpiry: Date.now() + 30 * 60 * 1000,     // 30 min window
    trades:     [],                                // completed trades
    proposals:  []                                 // pending proposals
  });
  historySave(h);
  return id;
}
function _histMyTeam(s) {
  // detect the human's team from members
  const uid = typeof me !== 'undefined' ? me.uid : null;
  if (!uid) return null;
  const t = TEAMS.find(t => { const ts = (s.teams || {})[t.id]; return ts && ts.owner === uid; });
  return t ? t.id : null;
}
function _histOwners(s) {
  // record which teamIds had a real human owner (uid → teamId mapping, stored as teamId → true)
  const owners = {};
  TEAMS.forEach(t => {
    const ts = (s.teams || {})[t.id];
    if (ts && ts.owner) owners[t.id] = true;
  });
  return owners;
}

function historyGet(id) { return historyLoad().find(e => e.id === id) || null; }
function historyUpdate(id, patch) {
  const h = historyLoad();
  const idx = h.findIndex(e => e.id === id);
  if (idx < 0) return;
  Object.assign(h[idx], patch);
  historySave(h);
  return h[idx];
}
function isTradeOpen(entry) {
  if (!entry) return false;
  if (!entry.tradeOpen) return false;
  return Date.now() < entry.tradeExpiry;
}

/* ---- Proposals ---- */
/* A proposal: { id, fromTeam, toTeam, offeredPlayerIds[], requestedPlayerIds[], status, createdAt, resolvedAt } */
function proposalCreate(histId, fromTeam, toTeam, offered, requested) {
  const entry = historyGet(histId); if (!entry) return null;
  const prop = {
    id: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    fromTeam, toTeam,
    offered,       // array of player ids fromTeam offers
    requested,     // array of player ids fromTeam wants from toTeam
    status: 'pending',
    createdAt: Date.now()
  };
  entry.proposals = [...(entry.proposals || []), prop];
  historyUpdate(histId, { proposals: entry.proposals });
  return prop;
}
function proposalResolve(histId, propId, accept) {
  const entry = historyGet(histId); if (!entry) return false;
  const props = entry.proposals || [];
  const prop = props.find(p => p.id === propId);
  if (!prop || prop.status !== 'pending') return false;

  prop.status = accept ? 'accepted' : 'declined';
  prop.resolvedAt = Date.now();

  if (accept) {
    // Swap players between squads
    const squads = entry.squads;
    prop.offered.forEach(pid => {
      const price = squads[prop.fromTeam]?.[pid];
      delete squads[prop.fromTeam][pid];
      if (!squads[prop.toTeam]) squads[prop.toTeam] = {};
      squads[prop.toTeam][pid] = price || 0;
    });
    prop.requested.forEach(pid => {
      const price = squads[prop.toTeam]?.[pid];
      delete squads[prop.toTeam][pid];
      if (!squads[prop.fromTeam]) squads[prop.fromTeam] = {};
      squads[prop.fromTeam][pid] = price || 0;
    });
    entry.trades = [...(entry.trades || []), { ...prop, type: 'trade', at: Date.now() }];
    historyUpdate(histId, { proposals: props, squads, trades: entry.trades });
  } else {
    historyUpdate(histId, { proposals: props });
  }
  return true;
}
function proposalRelease(histId, teamId, playerIds) {
  // Release player(s) — no swap, just drop them from squad
  const entry = historyGet(histId); if (!entry) return;
  const squads = entry.squads;
  playerIds.forEach(pid => { if (squads[teamId]) delete squads[teamId][pid]; });
  entry.trades = [...(entry.trades || []), { id: Date.now() + '_rel', type: 'release', team: teamId, players: playerIds, at: Date.now() }];
  historyUpdate(histId, { squads, trades: entry.trades });
}

/* Close the trade window early */
function closeTradeWindow(histId) { historyUpdate(histId, { tradeOpen: false }); }

/* Auto-expire: call on page load / screen-trade open */
function maybeExpireTrade(histId) {
  const e = historyGet(histId);
  if (e && e.tradeOpen && Date.now() >= e.tradeExpiry) {
    historyUpdate(histId, { tradeOpen: false });
    return true;
  }
  return false;
}

/* ===== js/app.js =====*/
﻿/* IPL Auction Arena — UI, networking and host-side auction loop. */
(() => {
'use strict';
const $ = (q, e = document) => e.querySelector(q);
const $$ = (q, e = document) => [...e.querySelectorAll(q)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { const v = localStorage.getItem('ipl_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('ipl_' + k, JSON.stringify(v)); } catch {} } };
const setHTML = (el, h) => { if (el && el._h !== h) { el._h = h; el.innerHTML = h; } };
const rand = (a, b) => a + Math.random() * (b - a);

/* ============================================================ STORES */
let store = null, state = null;
const now = () => Date.now();
let me = { uid: LS.get('uid', null), name: LS.get('name', '') };
if (!me.uid) { me.uid = 'u' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); LS.set('uid', me.uid); }

const getPath = (o, p) => p.split('/').reduce((a, k) => a == null ? undefined : a[k], o);
function setPath(o, p, v) {
  const ks = p.split('/'); let a = o;
  for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null || typeof a[ks[i]] !== 'object') a[ks[i]] = {}; a = a[ks[i]]; }
  const k = ks[ks.length - 1];
  if (v === null || v === undefined) delete a[k]; else a[k] = JSON.parse(JSON.stringify(v));
}
class LocalStore {
  constructor(init) { this.s = init; this.cbs = []; }
  on(cb) { this.cbs.push(cb); this._emit(); }
  _emit() { if (this._q) return; this._q = 1; setTimeout(() => { this._q = 0; this.cbs.forEach(f => f(this.s)); }, 0); }
  update(m) { for (const k in m) setPath(this.s, k, m[k]); this._emit(); return Promise.resolve(); }
  tx(path, fn) {
    const cur = getPath(this.s, path), r = fn(cur == null ? null : JSON.parse(JSON.stringify(cur)));
    if (r === undefined) return Promise.resolve({ ok: false });
    setPath(this.s, path, r); this._emit(); return Promise.resolve({ ok: true, val: r });
  }
  off() { this.cbs = []; }
}
/* Rooms live in localStorage and sync between tabs/windows of the same browser via the "storage" event. */
const ROOM_KEY = c => 'ipl_room_' + c;
class LsStore extends LocalStore {
  constructor(code) {
    super(null); this.k = ROOM_KEY(code); this.s = this._load();
    this.h = e => { if (e.key === this.k) { this.s = this._load(); this._emit(); } };
    addEventListener('storage', this.h);
  }
  _load() { try { return JSON.parse(localStorage.getItem(this.k)); } catch { return null; } }
  _save() { try { localStorage.setItem(this.k, JSON.stringify(this.s)); } catch (e) { console.warn('save failed', e); } }
  update(m) { const l = this._load(); if (!l) return Promise.resolve(); this.s = l; const r = super.update(m); this._save(); return r; }
  tx(path, fn) { const l = this._load(); if (!l) return Promise.resolve({ ok: false }); this.s = l; const r = super.tx(path, fn); this._save(); return r; }
  off() { removeEventListener('storage', this.h); this.cbs = []; }
}
const roomExists = code => { try { return !!JSON.parse(localStorage.getItem(ROOM_KEY(code)))?.meta; } catch { return false; } };
function cleanOldRooms() {   // drop rooms untouched for 24h
  try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith('ipl_room_')) { const r = JSON.parse(localStorage.getItem(k)); if (!r || !r.meta || Date.now() - (r.meta.beat || 0) > 864e5) localStorage.removeItem(k); } } } catch {}
}

/* ============================================================ SMALL UTILS */
const orderOf = s => Array.isArray(s.order) ? s.order : Object.values(s.order || {});
const isHost = () => state && state.meta.host === me.uid;
const myTeam = s => { s = s || state; if (!s) return null; const t = TEAMS.find(t => (s.teams || {})[t.id]?.owner === me.uid); return t ? t.id : null; };
const fresh = (s, uid, ms = 20000) => { const m = (s.members || {})[uid]; return !!m && now() - (m.seen || 0) < ms; };
const botControlled = (s, ts) => ts.bot || (ts.owner && s.meta.status === 'live' && !fresh(s, ts.owner, 25000));
const logKey = () => now() + '_' + Math.random().toString(36).slice(2, 6);
const badge = (id, sz = '') => { const t = TEAM_BY_ID[id]; return t ? `<span class="tb ${sz}" style="--c1:${t.c1};--c2:${t.c2};--ink:${t.ink}">${t.id}</span>` : ''; };
function toast(msg, type = '') { const d = document.createElement('div'); d.className = 'toast ' + type; d.innerHTML = msg; $('#toasts').appendChild(d); setTimeout(() => d.classList.add('out'), 3200); setTimeout(() => d.remove(), 3700); }
function openModal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; }
const closeModal = () => { $('#modal').hidden = true; };
function show(name) { document.body.dataset.screen = name; $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + name)); window.scrollTo(0, 0); }

/* ---- sound ---- */
let AC = null, muted = LS.get('mute', false);
function tone(f, d = .12, type = 'sine', v = .07, delay = 0) {
  if (muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + delay;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d);
  } catch {}
}
const sfx = {
  bid: () => tone(620, .07, 'triangle'),
  mine: () => { tone(880, .09, 'triangle'); tone(1175, .12, 'triangle', .07, .08); },
  sold: () => { tone(196, .3, 'square', .09); tone(147, .5, 'square', .09, .2); },
  unsold: () => tone(140, .45, 'sawtooth', .05),
  tick: () => {
    // Sharp beep: short high-pitched burst with a quick fade
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const t = AC.currentTime;
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'square'; o.frequency.value = 1200;
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g).connect(AC.destination);
      o.start(t); o.stop(t + 0.13);
    } catch {}
  },
  next: () => { tone(523, .1); tone(784, .16, 'sine', .07, .1); },
  star: () => { tone(988, .1); tone(1319, .1, 'sine', .07, .1); tone(1568, .16, 'sine', .07, .2); },
};

/* ---- confetti ---- */
const fx = $('#fx'), fctx = fx.getContext('2d'); let parts = [], fxOn = false;
function resizeFx() { fx.width = innerWidth; fx.height = innerHeight; }
addEventListener('resize', resizeFx); resizeFx();
function confetti(colors = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#fff'], n = 160) {
  for (let i = 0; i < n; i++) parts.push({ x: innerWidth / 2 + rand(-120, 120), y: innerHeight * .35, vx: rand(-9, 9), vy: rand(-14, -3), g: .35, s: rand(5, 11), c: colors[i % colors.length], r: rand(0, 6), vr: rand(-.3, .3), life: rand(90, 170) });
  if (!fxOn) { fxOn = true; requestAnimationFrame(stepFx); }
}
function stepFx() {
  fctx.clearRect(0, 0, fx.width, fx.height);
  parts = parts.filter(p => p.life-- > 0 && p.y < fx.height + 30);
  for (const p of parts) { p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.r); fctx.globalAlpha = Math.min(1, p.life / 40); fctx.fillStyle = p.c; fctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); fctx.restore(); }
  if (parts.length) requestAnimationFrame(stepFx); else { fxOn = false; fctx.clearRect(0, 0, fx.width, fx.height); }
}
function floatEmoji(e, who) {
  const d = document.createElement('div'); d.className = 'floater'; d.style.left = rand(10, 85) + '%';
  d.innerHTML = `<span>${esc(e)}</span><small>${esc(who || '')}</small>`; $('#floaters').appendChild(d); setTimeout(() => d.remove(), 2600);
}

/* ============================================================ ROOM LIFECYCLE */
function newRoom(code, solo) {
  const mode = ui.mode || 'mega', year = ui.year || (mode === 'mini' ? MINI_YEARS[0] : MEGA_YEARS[0]), purse = seasonPurse(year);
  const teams = {}; TEAMS.forEach(t => teams[t.id] = teamPlays(t.id, year) ? { on: false, purse } : { on: false, off: true, absent: true, purse: 0 });
  return {
    meta: { code, host: me.uid, beat: now(), status: 'lobby', solo: !!solo, mode, year, seed: Math.floor(Math.random() * 2 ** 31), created: now(),
      settings: { purse, timer: 15, minSquad: (SEASONS[year] || {}).minSquad || 15, maxSquad: 25, maxOS: 8, botLevel: 1, autofill: true } },
    members: { [me.uid]: { name: me.name, seen: now() } }, teams,
  };
}
function readName() {
  const n = $('#nameInput').value.trim().slice(0, 16);
  if (!n) { toast('Enter your name first', 'warn'); $('#nameInput').focus(); return null; }
  me.name = n; LS.set('name', n); return n;
}
const genCode = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; for (let i = 0; i < 5; i++) c += a[Math.floor(Math.random() * a.length)]; return c; };

async function startSolo() {
  if (!readName()) return;
  enterRoom(new LocalStore(newRoom('SOLO', true)), 'SOLO');
}
function createRoom() {
  if (!readName()) return;
  let code, tries = 0;
  do { code = genCode(); } while (roomExists(code) && ++tries < 20);
  try { localStorage.setItem(ROOM_KEY(code), JSON.stringify(newRoom(code))); } catch (e) { return toast('Could not create room: ' + esc(e.message), 'bad'); }
  enterRoom(new LsStore(code), code);
}
function joinRoom(code) {
  if (!readName()) return;
  code = (code || $('#codeInput').value).trim().toUpperCase();
  if (code.length < 4) return toast('Enter the room code', 'warn');
  if (!roomExists(code)) return toast('Room ' + esc(code) + ' not found in this browser', 'bad');
  const st = new LsStore(code);
  st.update({ ['members/' + me.uid]: { name: me.name, seen: now() } });
  enterRoom(st, code);
}
let timers = [];
function enterRoom(st, code) {
  leaveCleanup(); store = st; state = null; resetUi();
  LS.set('last', { code, solo: code === 'SOLO' });
  store.on(onState);
  timers = [setInterval(hostTick, 250), setInterval(uiTick, 100), setInterval(heartbeat, 4000)];
  heartbeat();
}
function leaveCleanup() { timers.forEach(clearInterval); timers = []; if (store) store.off(); store = null; }
async function leaveRoom() {
  if (store && state) {
    const s = state, upd = {};
    upd['members/' + me.uid] = null;
    if (s.meta.status === 'lobby') { const t = myTeam(s); if (t) upd[`teams/${t}/owner`] = null; }
    try { await store.update(upd); } catch {}
  }
  leaveCleanup(); state = null; LS.set('last', null); show('home'); refreshHome();
}
function heartbeat() {
  if (!store || !state) return;
  const upd = { ['members/' + me.uid + '/seen']: now(), ['members/' + me.uid + '/name']: me.name };
  if (isHost()) upd['meta/beat'] = now();
  store.update(upd);
  // host failover
  if (!isHost() && !state.meta.solo && now() - (state.meta.beat || 0) > 14000) {
    const alive = Object.keys(state.members || {}).filter(u => fresh(state, u, 14000)).sort();
    if (alive[0] === me.uid) store.tx('meta/host', h => h === state.meta.host ? me.uid : undefined).then(r => { if (r.ok) { store.update({ 'meta/beat': now() }); toast('You are now the host'); } });
  }
}

/* ============================================================ STATE ROUTER */
const ui = { tab: 'activity', pid: null, n: 0, st: null, feed: [], auto: 0, autoAt: 0, tickSec: -1, joinedAt: 0, reactSeen: {}, status: null, watch: new Set(LS.get('watch', [])), resultsFor: null };
function resetUi() { Object.assign(ui, { pid: null, n: 0, st: null, feed: [], auto: 0, autoAt: 0, tickSec: -1, joinedAt: now(), reactSeen: {}, status: null, resultsFor: null, _actSeeded: false, chatSeen: null, _histSaved: false, _lastHistId: null }); actCount = 0; }

function onState(s) {
  if (!s || !s.meta) { if (state) { toast('Room closed', 'warn'); leaveCleanup(); state = null; show('home'); } return; }
  if (s.meta.year) applySeason(s.meta.year);
  const first = !state; state = s;
  const auctionEnded = s.meta.status === 'done' && (first || ui.status !== s.meta.status);
  if (first || ui.status !== s.meta.status) {
    ui.status = s.meta.status;
    show(s.meta.status === 'lobby' ? 'lobby' : s.meta.status === 'live' ? 'auction' : 'results');
    if (s.meta.status === 'live') { ui.pid = null; ui.feed = []; ui._actSeeded = false; ui._histSaved = false; ui._lastHistId = null; actCount = 0; const af = $('#activityFeed'); if (af) af.innerHTML = ''; liveTrade.myTeam = null; ltReset(); }
    if (s.meta.status === 'done') { ui.resultsFor = null; }
    // show/hide mid-auction trade button
    const abt = $('#btnAuctionTrade'); if (abt) abt.style.display = s.meta.status === 'done' && ui._lastHistId ? '' : 'none';
  }
  if (!first) {} else (s.react ? Object.entries(s.react) : []).forEach(([u, r]) => ui.reactSeen[u] = r.t);
  if (s.meta.status === 'lobby') renderLobby(s);
  else if (s.meta.status === 'live') renderAuction(s);
  else renderResults(s);
  if (auctionEnded && ui._lastHistId) openTradeScreen(ui._lastHistId);
  processReactions(s);
}

/* ============================================================ PICK FLOW: format → season → retentions */
const modeLabel = m => m === 'mini' ? 'Mini' : 'Mega';
function openModeFlow(flow) {
  ui.flow = flow;
  const nm = $('#nameInput').value.trim() || me.name || 'there';
  $('#pickWho').textContent = `Hi ${nm} — pick the auction format for your ${flow === 'create' ? 'online room' : 'solo game'}.`;
  show('mode');
}
function renderYears() {
  const mini = ui.mode === 'mini';
  $('#yearsTitle').textContent = mini ? 'Mini auctions' : 'Mega auctions';
  $('#yearsHint').textContent = mini
    ? 'These seasons were held as mini auctions. Teams keep most of their squad — released players go under the hammer with a smaller purse.'
    : 'These seasons were held as mega auctions. Each franchise kept only its retained stars — everyone else entered the pool.';
  setHTML($('#yearsBody'), (mini ? MINI_YEARS : MEGA_YEARS).map(y =>
    `<button class="ycard" data-act="pickyear" data-year="${y}">${y}<small>${mini ? 'Mini auction' : 'Mega auction'}</small></button>`).join(''));
}
function retentionsHtml(res, filterTid) {
  const teams = TEAMS.filter(t => res.lists[t.id] && (!filterTid || t.id === filterTid));
  if (!teams.length) return '<div class="empty" style="padding:24px 0;text-align:center">No retained players for this team.</div>';
  return teams.map(t => {
    const list = res.lists[t.id] || [];
    const spent = list.reduce((a, x) => a + x.price, 0);
    const rows = list.map(x => {
      const p = PMAP[x.id];
      return p ? `<div class="rp"><span><i class="ra">${ROLE_ICON[p.role]}</i> ${esc(p.n)}</span><b>${fmt(x.price)}</b></div>` : '';
    }).join('');
    return `<div class="retcard" style="--c1:${t.c1};--c2:${t.c2}">
      <div class="rthead">${badge(t.id)}<div><b>${t.name}</b><small>${list.length} retained · ${fmt(spent)}</small></div></div>
      ${rows || '<div class="empty">No retentions</div>'}
    </div>`;
  }).join('');
}

function renderRetFilterRow(res, filterTid) {
  const activeTids = TEAMS.filter(t => res.lists[t.id] && (res.lists[t.id] || []).length > 0);
  const pills = [`<button class="ret-filter-pill${!filterTid ? ' active' : ''}" data-act="filterRetTeam" data-tid="">All teams</button>`]
    .concat(activeTids.map(t =>
      `<button class="ret-filter-pill${filterTid === t.id ? ' active' : ''}" data-act="filterRetTeam" data-tid="${t.id}" style="--c1:${t.c1};--c2:${t.c2}">${badge(t.id)} <span>${esc(t.name)}</span></button>`
    )).join('');
  setHTML($('#retFilterRow'), pills);
}

function applyRetFilter(res, filterTid) {
  const grid = $('#retentionBody');
  if (!grid) return;
  grid.classList.toggle('single', !!filterTid);
  setHTML(grid, retentionsHtml(res, filterTid));
}

function renderRetentionScreen() {
  if (ui.retFilter === undefined) ui.retFilter = '';
  const res = resolveRetentions(ui.mode, ui.year);
  $('#retTitle').textContent = `${modeLabel(ui.mode)} Auction ${ui.year}`;
  $('#retSummary').innerHTML = `<b>${res.excl.size}</b> players retained across the franchises · <b>${res.pool.length}</b> players go under the hammer` + (res.missing.length ? ` · not in this game's pool: ${res.missing.map(esc).join(', ')}` : '');
  renderRetFilterRow(res, ui.retFilter);
  applyRetFilter(res, ui.retFilter);
  const pool = res.pool.map(id => PMAP[id]).sort((x, y) => y.r - x.r);
  $('#poolTitle').textContent = `Players in the auction (${pool.length})`;
  setHTML($('#poolBody'), pool.map(p => `<div class="rp"><span><i class="ra">${ROLE_ICON[p.role]}</i> ${esc(p.n)}${p.os ? ' <small>' + p.nat + '</small>' : ''}</span><b>${p.r} · ${fmt(p.base)}</b></div>`).join(''));
  $('#btnGoLobby').textContent = ui.flow === 'create' ? 'Create room with this auction →' : 'Start solo auction vs AI →';
}

function showRetentions() {
  const s = state; if (!s) return;
  const res = resolveRetentions(s.meta.mode, s.meta.year);
  openModal(`<h2>${modeLabel(s.meta.mode)} Auction ${s.meta.year} — retentions</h2><div class="hint" style="margin-bottom:10px">${res.excl.size} players retained · ${res.pool.length} in the auction pool</div><div class="ret-grid inmodal">${retentionsHtml(res)}</div>`);
}

/* ============================================================ LOBBY */
function renderLobby(s) {
  const st = s.meta.settings, host = isHost(), mine = myTeam(s);
  $('#lobbyCode').textContent = s.meta.solo ? 'SOLO' : s.meta.code;
  $('#lobbyMode').textContent = `${modeLabel(s.meta.mode || 'mega')} Auction ${s.meta.year || ''}`;
  const cards = TEAMS.filter(t => !(s.teams[t.id] || {}).absent).map(t => {
    const ts = s.teams[t.id] || {}, owner = ts.owner && (s.members || {})[ts.owner];
    let cls = 'open', status = 'Click to claim', btns = '';
    if (ts.owner === me.uid) { cls = 'mine'; status = 'You'; }
    else if (ts.owner) { cls = 'taken'; status = esc(owner ? owner.name : 'Player'); }
    else if (ts.bot) { cls = 'bot'; status = 'AI franchise'; if (host) btns = `<button class="mini-btn" data-act="botoff" data-t="${t.id}">Remove</button>`; }
    else if (ts.off) { cls = 'off'; status = 'Sitting out'; if (host) btns = `<button class="mini-btn" data-act="teamon" data-t="${t.id}">Enable</button>`; }
    else if (host) btns = `<button class="mini-btn" data-act="addbot" data-t="${t.id}">+ AI</button><button class="mini-btn" data-act="teamoff" data-t="${t.id}">Skip</button>`;
    return `<div class="tcard ${cls}" style="--c1:${t.c1};--c2:${t.c2};--ink:${t.ink}" ${cls === 'open' ? `data-act="claim" data-t="${t.id}"` : ''}>
      <div class="tcb">${t.id}</div><div class="tcn">${t.name}</div><div class="tcs">${status}</div><div class="tcbtn">${btns}</div></div>`;
  }).join('');
  setHTML($('#lobbyTeams'), cards);
  setHTML($('#lobbyHostBar'), host ? `<button class="btn sm" data-act="fillbots">Fill open slots with AI</button><button class="btn sm" data-act="clearbots">Clear AI</button>` : `<div class="hint">Waiting for the host to start…</div>`);

  const dis = host ? '' : 'disabled';
  const opt = (arr, cur) => (arr.some(v => +v[0] === +cur) ? arr : [...arr, [cur, '₹' + (cur / 100) + ' Cr']].sort((a, b) => a[0] - b[0])).map(v => `<option value="${v[0]}" ${+v[0] === +cur ? 'selected' : ''}>${v[1]}</option>`).join('');
  setHTML($('#lobbySettings'), `
    <label>Purse<select ${dis} data-set="purse" data-num="1">${opt([[2000, '₹20 Cr'], [3000, '₹30 Cr'], [4000, '₹40 Cr'], [6000, '₹60 Cr'], [8000, '₹80 Cr'], [9000, '₹90 Cr'], [10000, '₹100 Cr'], [12000, '₹120 Cr'], [15000, '₹150 Cr'], [20000, '₹200 Cr']], st.purse)}</select></label>
    <label>Bid timer<select ${dis} data-set="timer" data-num="1">${opt([[10, '10 s'], [15, '15 s'], [20, '20 s'], [30, '30 s']], st.timer)}</select></label>
    <label>Min squad<select ${dis} data-set="minSquad" data-num="1">${opt([[11, '11'], [15, '15'], [18, '18']], st.minSquad)}</select></label>
    <label>Max squad<select ${dis} data-set="maxSquad" data-num="1">${opt([[18, '18'], [20, '20'], [25, '25']], st.maxSquad)}</select></label>
    <label>Max overseas<select ${dis} data-set="maxOS" data-num="1">${opt([[4, '4'], [6, '6'], [8, '8'], [10, '10']], st.maxOS)}</select></label>
    <label>AI aggression<select ${dis} data-set="botLevel" data-num="1">${opt([[0.85, 'Chill'], [1, 'Normal'], [1.2, 'Savage']], st.botLevel)}</select></label>
    <label class="chk"><input type="checkbox" ${dis} data-set="autofill" ${st.autofill ? 'checked' : ''}> Auto-fill empty slots with AI at start</label>`);

  const mem = Object.entries(s.members || {}).map(([u, m]) => {
    const t = TEAMS.find(t => (s.teams[t.id] || {}).owner === u);
    return `<div class="mem"><i class="dot ${fresh(s, u) ? 'on' : ''}"></i>${esc(m.name)}${u === s.meta.host ? ' <small>host</small>' : ''}${u === me.uid ? ' <em>(you)</em>' : ''}<span>${t ? badge(t.id) : '<small>spectator</small>'}</span></div>`;
  }).join('');
  setHTML($('#lobbyMembers'), mem);
  renderChat(s, $('#chatLobby'));

  const active = TEAMS.filter(t => { const x = s.teams[t.id] || {}; return x.owner || x.bot || (st.autofill && !x.off); }).length;
  const btn = $('#btnStart'); btn.hidden = !host; btn.disabled = active < 2;
  $('#startHint').textContent = host ? (active < 2 ? 'Need at least 2 franchises in the auction.' : `${active} franchises will take part. ${mine ? '' : 'Tip: claim a team first, or you will spectate!'}`) : '';
}

/* ============================================================ HOST ACTIONS */
function claimTeam(tid) {
  const prev = myTeam();
  store.tx('teams/' + tid, t => { if (!t || t.owner || t.bot || t.absent) return; t.owner = me.uid; t.off = null; return t; }).then(r => {
    if (!r.ok) return toast('Team already taken', 'warn');
    if (prev) store.update({ [`teams/${prev}/owner`]: null });
  });
}
function startGame() {
  const s = state, st = s.meta.settings, upd = {};
  const act = TEAMS.filter(t => { const x = s.teams[t.id] || {}; return x.owner || x.bot || (st.autofill && !x.off); });
  if (act.length < 2) return toast('Need at least 2 franchises', 'warn');
  const ret = resolveRetentions(s.meta.mode, s.meta.year);
  upd.idx = 0; upd.round = 1; upd.cur = null; upd.unsold = null; upd.sold = null; upd.log = null;
  upd.order = buildQueue(s.meta.seed, ret.pool);
  upd['meta/status'] = 'live'; upd['meta/startedAt'] = now();
  upd['log/' + logKey()] = { t: now(), k: 'sys', m: `${ret.excl.size} players retained · ${ret.pool.length} in the auction pool (${modeLabel(s.meta.mode)} Auction ${s.meta.year})` };
  TEAMS.forEach(t => {
    const x = s.teams[t.id] || {}, on = act.includes(t);
    upd[`teams/${t.id}/on`] = on; upd[`teams/${t.id}/sq`] = null; upd[`teams/${t.id}/purse`] = st.purse;
    if (on && !x.owner && !x.bot) upd[`teams/${t.id}/bot`] = true;
    let spend = 0;
    (ret.lists[t.id] || []).forEach(r => {
      upd[`teams/${t.id}/sq/${r.id}`] = r.price; upd[`sold/${r.id}`] = { team: t.id, price: r.price, ret: true };
      spend += r.price;
    });
    upd[`teams/${t.id}/purse`] = st.purse - (ret.deduct ? spend : 0);
  });
  store.update(upd);
}

/* ---- the auction loop (runs on the host only) ---- */
let busy = false; const botSched = {};
async function hostTick() {
  const s = state; if (!store || !s || busy || !isHost() || s.meta.status !== 'live') return;
  busy = true;
  try {
    const c = s.cur;
    if (!c) { advanceTo(s, 0, false); return; }
    if (c.state === 'bidding') {
      if (now() >= c.endsAt) await resolveCur(s); else botsAct(s);
    } else if ((c.state === 'sold' || c.state === 'unsold') && now() >= c.until) advance(s);
  } finally { busy = false; }
}
function mkCur(s, pid) {
  const p = PMAP[pid], t = now(), st = s.meta.settings;
  const eligible = TEAMS.some(tm => (s.teams[tm.id] || {}).on && !canBid(s, tm.id, p, p.base));
  if (!eligible) return { pid, bid: p.base, n: 0, state: 'unsold', until: t + 900, openAt: t, endsAt: t, note: 'No eligible bidder' };
  return { pid, bid: p.base, bidder: null, n: 0, state: 'bidding', openAt: t + 3500, endsAt: t + 3500 + st.timer * 1000 };
}
function advanceTo(s, idx, markPrev) {
  const order = orderOf(s), upd = { idx };
  const cur = mkCur(s, order[idx]); upd.cur = cur;
  if (cur.note) upd[`unsold/${cur.pid}`] = true;
  store.update(upd);
}
function advance(s) {
  let idx = (s.idx || 0) + 1, order = orderOf(s); const upd = {};
  const full = TEAMS.filter(t => (s.teams[t.id] || {}).on).every(t => tInfo(s, t.id).n >= s.meta.settings.maxSquad);
  if (idx >= order.length || full) {
    const un = Object.keys(s.unsold || {}).map(Number);
    if ((s.round || 1) === 1 && un.length && !full) {
      order = un.sort((a, b) => PMAP[b].r - PMAP[a].r); idx = 0;
      Object.assign(upd, { order, round: 2, unsold: null }); upd[`log/${logKey()}`] = { t: now(), k: 'sys', m: `Accelerated round — ${un.length} unsold players return!` };
    } else { upd['meta/status'] = 'done'; store.update(upd); return; }
  }
  const s2 = Object.assign({}, s, { order }); const cur = mkCur(s2, order[idx]);
  upd.idx = idx; upd.cur = cur; if (cur.note) upd[`unsold/${cur.pid}`] = true;
  store.update(upd);
}
async function resolveCur(s) {
  const r = await store.tx('cur', c => {
    if (!c || c.state !== 'bidding' || now() < c.endsAt) return;
    c.state = c.bidder ? 'sold' : 'unsold'; c.until = now() + (c.bidder ? 4200 : 2400); return c;
  });
  if (!r.ok) return;
  const c = r.val, p = PMAP[c.pid], upd = {};
  if (c.bidder) {
    const ts = (state.teams || {})[c.bidder] || {};
    upd[`teams/${c.bidder}/purse`] = (ts.purse ?? 0) - c.bid; upd[`teams/${c.bidder}/sq/${c.pid}`] = c.bid;
    upd[`sold/${c.pid}`] = { team: c.bidder, price: c.bid };
    upd[`log/${logKey()}`] = { t: now(), k: 'sold', m: `${p.n}|${c.bidder}|${c.bid}` };
  } else { upd[`unsold/${c.pid}`] = true; upd[`log/${logKey()}`] = { t: now(), k: 'unsold', m: p.n }; }
  store.update(upd);
}
async function placeBid(tid, amount) {
  const s = state, c = s.cur, p = PMAP[c.pid], fullTimer = s.meta.settings.timer * 1000;
  const r = await store.tx('cur', cc => {
    if (!cc || cc.state !== 'bidding' || cc.pid !== p.id) return;
    const t = now(); if (t < cc.openAt || t >= cc.endsAt || cc.bidder === tid) return;
    if (amount < nextBid(cc, p)) return;
    cc.bid = amount; cc.bidder = tid; cc.n = (cc.n || 0) + 1; cc.endsAt = t + fullTimer; return cc;
  });
  return r.ok;
}
function botsAct(s) {
  const c = s.cur, t = now(); if (t < c.openAt) return;
  const p = PMAP[c.pid], key = c.pid + ':' + (c.n || 0);
  for (const tm of TEAMS) {
    const ts = (s.teams || {})[tm.id]; if (!ts || !ts.on || !botControlled(s, ts) || c.bidder === tm.id) continue;
    let sc = botSched[tm.id];
    if (!sc || sc.key !== key) sc = botSched[tm.id] = { key, at: t + (c.n ? rand(350, 1700) : rand(600, 3000)) };
    if (t < sc.at || sc.done) continue; sc.done = true;
    const req = nextBid(c, p), max = botMax(s, tm.id, p);
    if (req > max || canBid(s, tm.id, p, req)) continue;
    let amt = req; const step = incr(req);
    if (c.bidder && max - req >= step * 4 && Math.random() < Math.min(0.5, 0.15 + (max - req) / step / 40)) amt = Math.min(max, req + step * (1 + Math.floor(Math.random() * Math.min(6, (max - req) / step / 3 + 1))));
    if (canBid(s, tm.id, p, amt)) amt = req;
    placeBid(tm.id, amt); break;           // one bot acts per tick keeps it human-paced
  }
}

/* ============================================================ AUCTION RENDER */
function barsFor(p) {
  const h = hash('b' + p.id), j = k => ((h >> k) & 15) - 7, cl = v => Math.max(6, Math.min(99, Math.round(v)));
  const bowler = p.role === 'P' || p.role === 'S';
  const bat = bowler ? cl(p.r - 48 + j(0)) : p.role === 'A' ? cl(p.r - 5 + j(0)) : cl(p.r + Math.min(3, j(0)));
  const bowl = bowler ? cl(p.r + Math.min(3, j(4))) : p.role === 'A' ? cl(p.r - 8 + j(4)) : cl(10 + ((h >> 8) & 7));
  return [['Batting', bat], ['Bowling', bowl], ['Fielding', cl(72 + j(8) * 2 + (p.r - 75) / 3)], ['Form', cl(p.r - 6 + j(12) * 2)]];
}
const ROLE_TAG_CLASS = { B: 'bat', W: 'wk', A: 'ar', P: 'bowl', S: 'bowl' };
function fillPlayer(p) {
  const tm = TEAM_BY_ID[p.last];
  $('#pName').textContent = p.n;
  $('#pTags').innerHTML =
    `<span class="tag ${ROLE_TAG_CLASS[p.role]}">${ROLE_NAME[p.role]}</span>` +
    `<span class="tag ${p.os ? 'os' : 'ind'}">${p.os ? p.nat + ' · Overseas' : 'India'}</span>` +
    (p.u ? '<span class="tag unc">Uncapped</span>' : '') +
    (tm ? `<span class="tag last">Last: ${tm.id}</span>` : '');
  $('#pBase').textContent = fmt(p.base);
  $('#setPill').textContent = (SETS.indexOf(p.set) + 1) + '. ' + p.set;
  // progress bar
  const order = state ? orderOf(state) : [];
  const idx = state ? (state.idx || 0) : 0;
  const pct = order.length ? Math.round((idx / order.length) * 100) : 0;
  const fill = $('#auctionProgressFill'); if (fill) fill.style.width = pct + '%';
}
function renderAuction(s) {
  const c = s.cur, st = s.meta.settings, order = orderOf(s), mt = myTeam(s);
  // keep liveTrade in sync with the user's actual team
  if (mt && !liveTrade.myTeam) liveTrade.myTeam = mt;
  $('#roomCode').textContent = s.meta.solo ? 'SOLO' : s.meta.code;
  $('#progress').textContent = `Player ${Math.min((s.idx || 0) + 1, order.length)} of ${order.length}${s.round === 2 ? ' · Accelerated' : ''}`;
  renderSquadTab(s); renderUpNext(s); renderTradeTab(s); renderChat(s, $('#chatAuction')); renderHostCtl(s);
  // seed activity feed from log if first render
  if (!ui._actSeeded && s.log) {
    ui._actSeeded = true;
    const lines = Object.values(s.log).sort((a,b) => a.t - b.t);
    lines.forEach(e => {
      if (e.k === 'sold') { const [n, t2, pr] = e.m.split('|'); addActivityLine(s, {type:'sold', team:t2, amt:+pr, name:n}); }
      else if (e.k === 'unsold') addActivityLine(s, {type:'unsold', name:e.m});
      else addActivityLine(s, {type:'sys', msg:e.m});
    });
  }
  // chat messages show up in the activity feed too
  const chats = Object.entries(s.chat || {}).sort((a, b) => a[1].t - b[1].t);
  if (!ui.chatSeen) { ui.chatSeen = new Set(chats.map(c => c[0])); }
  chats.forEach(([k, m]) => { if (!ui.chatSeen.has(k)) { ui.chatSeen.add(k); addActivityLine(s, { type: 'chat', name: m.n, msg: m.m, tm: m.tm }); } });
  // my purse chip
  if (mt) { const pi = tInfo(s, mt); const pc = $('#myPurseChip'); if (pc) pc.textContent = fmt(pi.purse); }
  // in-auction settings (chat tab)
  renderInAuctionSettings(s);
  if (!c) return;
  const p = PMAP[c.pid]; if (!p) return;
  if (ui.pid !== c.pid) {
    ui.pid = c.pid; ui.n = 0; ui.st = null; ui.feed = []; ui.auto = 0; ui.tickSec = -1; $('#autoMax').value = '';
    fillPlayer(p);
    const stamp = $('#stamp'); stamp.className = 'stamp-overlay'; stamp.innerHTML = '';
    sfx.next();
    if (ui.watch.has(p.id)) { toast(`<b>${esc(p.n)}</b> from your watchlist is up`, 'good'); sfx.star(); }
  }
  renderBidPanel(s, c, p, mt);
  if ((c.n || 0) > ui.n) {
    ui.n = c.n; ui.feed.unshift({ team: c.bidder, amt: c.bid, pid: c.pid });
    if (c.bidder === mt) sfx.mine(); else sfx.bid();
    addActivityLine(s, { type: 'bid', team: c.bidder, amt: c.bid, name: p.n });
  }
  if (ui.st !== c.state) {
    ui.st = c.state;
    const stamp = $('#stamp');
    if (c.state === 'sold') {
      stamp.className = 'stamp-overlay sold show';
      stamp.innerHTML = `SOLD!<small>${esc(TEAM_BY_ID[c.bidder].name)} · ${fmt(c.bid)}</small>`;
      sfx.sold();
      addActivityLine(s, { type: 'sold', team: c.bidder, amt: c.bid, name: p.n });
      const tm = TEAM_BY_ID[c.bidder];
      if (c.bidder === mt) { confetti([tm.c1, tm.c2, '#fff', '#ffd166']); toast(`You bought <b>${esc(p.n)}</b> for ${fmt(c.bid)}`, 'good'); }
    } else if (c.state === 'unsold') {
      stamp.className = 'stamp-overlay unsold show';
      stamp.innerHTML = `UNSOLD<small>${esc(c.note || 'No takers')}</small>`;
      sfx.unsold();
      addActivityLine(s, { type: 'unsold', name: p.n });
    } else { stamp.className = 'stamp-overlay'; stamp.innerHTML = ''; }
  }
  renderActions(s);
}
const teamLabel = (s, tid) => { const t = (s.teams || {})[tid] || {}; const m = t.owner && (s.members || {})[t.owner]; return TEAM_BY_ID[tid].name + (m ? ' — ' + m.name : ''); };

/* activity feed */
let actCount = 0;
function addActivityLine(s, ev) {
  const el = $('#activityFeed'); if (!el) return;
  let icon = '', cls = '', text = '';
  const mt = myTeam(s);
  if (ev.type === 'bid') {
    const isMe = ev.team === mt;
    icon = badge(ev.team);
    cls = 'al-bid';
    text = `<span class="al-team" style="color:${isMe ? 'var(--gold)' : 'var(--blue)'}">${esc(teamLabel(s, ev.team))}</span> bid <span class="al-price">${fmt(ev.amt)}</span> on <b>${esc(ev.name)}</b>`;
  } else if (ev.type === 'sold') {
    icon = badge(ev.team); cls = 'al-sold';
    text = `<b>${esc(ev.name)}</b> SOLD to <span class="al-team">${esc(teamLabel(s, ev.team))}</span> for <span class="al-price">${fmt(ev.amt)}</span>`;
  } else if (ev.type === 'unsold') {
    icon = '<span class="x">✕</span>'; cls = 'al-unsold'; text = `<b>${esc(ev.name)}</b> went unsold`;
  } else if (ev.type === 'sys') {
    icon = '<span class="x">•</span>'; cls = 'al-sys'; text = esc(ev.msg);
  } else if (ev.type === 'chat') {
    icon = ev.tm ? badge(ev.tm) : '<span class="x">•</span>'; cls = 'al-chat';
    text = `<span class="al-team">${esc(ev.name)}</span>: ${esc(ev.msg)}`;
  } else if (ev.type === 'join') {
    icon = '<span class="x">+</span>'; cls = 'al-join'; text = `<b>${esc(ev.name)}</b> joined the room`;
  }
  const div = document.createElement('div');
  div.className = `activity-line ${cls}`;
  div.innerHTML = `<span class="al-icon">${icon}</span><span class="al-text">${text}</span>`;
  el.insertBefore(div, el.firstChild);
  while (el.children.length > 60) el.removeChild(el.lastChild);
  if (ui.tab !== 'activity') actCount++; const badge2 = $('#actBadge'); if (badge2) badge2.textContent = actCount > 99 ? '99+' : actCount;
}
function renderInAuctionSettings(s) {
  const st = s.meta.settings, host = isHost(), dis = host ? '' : 'disabled';
  const opt = (arr, cur) => (arr.some(v => +v[0] === +cur) ? arr : [...arr, [cur, '₹' + (cur / 100) + ' Cr']].sort((a, b) => a[0] - b[0])).map(v => `<option value="${v[0]}" ${+v[0] === +cur ? 'selected' : ''}>${v[1]}</option>`).join('');
  setHTML($('#inAuctionSettings'), `<div style="display:grid;gap:8px">
    <label style="display:flex;justify-content:space-between;align-items:center;font-size:12px">Purse <select ${dis} data-set="purse" data-num="1">${opt([[4000,'₹40Cr'],[6000,'₹60Cr'],[8000,'₹80Cr'],[9000,'₹90Cr'],[10000,'₹100Cr'],[12000,'₹120Cr'],[15000,'₹150Cr'],[20000,'₹200Cr']],st.purse)}</select></label>
    <label style="display:flex;justify-content:space-between;align-items:center;font-size:12px">AI level <select ${dis} data-set="botLevel" data-num="1">${opt([[0.85,'Chill'],[1,'Normal'],[1.2,'Savage']],st.botLevel)}</select></label>
  </div>`);
}

function renderBidPanel(s, c, p, mt) {
  const lead = c.bidder;
  $('#curBid').textContent = fmt(c.bid);
  $('#curLeader').innerHTML = lead ? `${badge(lead)} <span>${esc(teamLabel(s, lead))}${lead === mt ? ' (you)' : ''}</span>` : (c.state === 'unsold' ? 'No bids' : 'Opening at base price');
  $('#bidPanel').classList.toggle('mine', !!lead && lead === mt);
  $('#fairHint').textContent = 'Fair value ≈ ' + fmt(fairValue(p, s.meta.settings.purse));
  const w = ui.watch.has(p.id), b = $('#btnStar'); b.textContent = w ? '★ Watching' : '☆ Watch'; b.classList.toggle('on', w);
}
function renderActions(s) {
  const c = s.cur, p = PMAP[c.pid], mt = myTeam(s), st = s.meta.settings;
  const bidding = c.state === 'bidding', open = now() >= c.openAt, req = nextBid(c, p);
  let reason = !mt ? 'Spectating' : c.bidder === mt ? 'You are the highest bidder' : (canBid(s, mt, p, req) || '');
  if (c.state === 'paused') reason = 'Auction paused';
  const can = bidding && open && mt && c.bidder !== mt && !canBid(s, mt, p, req);
  const b = $('#btnBid'); b.disabled = !can; b.dataset.amt = req;
  b.textContent = c.bidder === mt ? 'YOU LEAD' : c.state === 'sold' || c.state === 'unsold' ? 'NEXT PLAYER…' : `BID ${fmt(req)}`;
  b.classList.toggle('leading', c.bidder === mt);
  $('#reasonMsg').textContent = reason;
  const ai = $('#autoMax'); ai.disabled = !mt;
  $('#autoState').textContent = ui.auto > 0 ? (c.bidder === mt ? `max ${fmt(ui.auto)}` : req > ui.auto ? 'limit reached' : `up to ${fmt(ui.auto)}`) : '';
}
function renderSquadTab(s) {
  const mt = myTeam(s), el = $('#tab-squad');
  if (!mt) return setHTML(el, '<div class="empty">You are spectating — no squad.</div>');
  const i = tInfo(s, mt), st = s.meta.settings, bowl = i.pl.filter(p => 'PSA'.includes(p.role)).length;
  const chk = (ok, txt) => `<li class="${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${txt}</li>`;
  const sold = s.sold || {};
  const groups = Object.keys(ROLE_NAME).map(r => {
    const l = i.pl.filter(p => p.role === r).sort((a, b) => b.r - a.r); if (!l.length) return '';
    return `<div class="role-group"><h4>${ROLE_NAME[r]}s <small>(${l.length})</small></h4>${l.map(p => `<div class="squad-player"><span>${esc(p.n)}${p.os ? ' <em>OS</em>' : ''}</span><b>${fmt((sold[p.id] || {}).price || 0)}</b></div>`).join('')}</div>`;
  }).join('');
  const spent = st.purse - i.purse;
  setHTML(el, `<div class="squad-stat-row"><div><small>Purse left</small><b>${fmt(i.purse)}</b></div><div><small>Spent</small><b>${fmt(spent)}</b></div><div><small>Squad</small><b>${i.n}/${st.maxSquad}</b></div></div>
    <ul class="squad-checks">${chk(i.n >= st.minSquad, `Min ${i.n}/${st.minSquad}`)}${chk(i.roles.W >= 1, '1+ keeper')}${chk(bowl >= 5, `5+ bowlers (${bowl})`)}${chk(i.os <= st.maxOS, `Overseas ${i.os}/${st.maxOS}`)}</ul>
    ${groups || '<div class="empty">No players yet. Bid to build your squad!</div>'}`);
}
function renderUpNext(s) {
  const order = orderOf(s), idx = s.idx || 0, rows = []; let prev = (PMAP[order[idx]] || {}).set;
  for (let k = idx + 1; k < Math.min(order.length, idx + 16); k++) {
    const p = PMAP[order[k]]; if (p.set !== prev) { rows.push(`<div class="set-sep">— ${p.set} Set —</div>`); prev = p.set; }
    rows.push(`<div class="upnext-row"><span class="rnum">${p.r}</span><div><b>${esc(p.n)}</b><small>${ROLE_NAME[p.role]} · ${p.os ? p.nat : 'IND'} · base ${fmt(p.base)}</small></div><button class="watch-btn ${ui.watch.has(p.id) ? 'on' : ''}" data-act="watch" data-p="${p.id}">${ui.watch.has(p.id) ? '★' : '☆'}</button></div>`);
  }
  const w = [...ui.watch].filter(id => PMAP[id] && !(s.sold || {})[id] && order.indexOf(id) > idx).length;
  setHTML($('#tab-upnext'), `<div class="hint">Watchlist: ${w} upcoming target${w === 1 ? '' : 's'}</div>` + (rows.join('') || '<div class="empty">That’s the last player!</div>'));
}
/* ============================================================
   LIVE IN-AUCTION TRADE SYSTEM
   Works directly off the live `state` object (no localStorage snapshot).
   Proposals are stored under state.trades / state.tradeProposals so every
   participant sees them in real-time via the existing store subscription.
   ============================================================ */
const liveTrade = {
  myTeam:       null,   // tid the user is acting as (auto-filled from myTeam(s))
  selectedTeam: null,   // counterparty team selected in step 2
  offerIds:     [],     // player ids (numbers) the user is offering
  requestIds:   [],     // player ids the user wants back
  releaseIds:   [],     // player ids to release (no return)
};

function ltReset() {
  liveTrade.selectedTeam = null;
  liveTrade.offerIds     = [];
  liveTrade.requestIds   = [];
  liveTrade.releaseIds   = [];
}

/* Get a team's current players from live state */
function ltPlayersOf(s, tid) {
  const sq = (s.teams[tid] || {}).sq || {};
  return Object.entries(sq)
    .map(([pid, price]) => ({ p: PMAP[+pid], price: +price }))
    .filter(x => x.p)
    .sort((a, b) => b.p.r - a.p.r);
}

/* Is a team AI-controlled in live state? */
function ltIsAi(s, tid) {
  const ts = s.teams[tid] || {};
  return !ts.owner || ts.bot === true;
}

/* AI auto-evaluates and responds to a live trade proposal */
function ltAiRespond(s, prop) {
  const aiTid     = prop.toTeam;
  const offered   = prop.offered.map(id => PMAP[id]).filter(Boolean);
  const requested = prop.requested.map(id => PMAP[id]).filter(Boolean);
  if (!offered.length || !requested.length) {
    store.update({ [`tradeProposals/${prop.id}/status`]: 'declined', [`tradeProposals/${prop.id}/resolvedAt`]: now() });
    return;
  }
  const sum = arr => arr.reduce((a, p) => a + (p.r || 0), 0);
  const ratio    = sum(offered) / Math.max(1, sum(requested));
  const starLock = requested.some(p => (p.r || 0) >= 88) && sum(offered) < sum(requested);
  const aiSquad  = ltPlayersOf(s, aiTid);
  const roles    = { B:0,W:0,A:0,P:0,S:0 };
  aiSquad.forEach(x => { if (roles[x.p.role] !== undefined) roles[x.p.role]++; });
  const needBonus = offered.some(p => (roles[p.role]||0) < ({B:5,W:2,A:4,P:5,S:3}[p.role]||4)) ? 0.06 : 0;
  const accept = !starLock && ratio >= 0.90 - needBonus;

  setTimeout(() => {
    if (accept) {
      // Build the squad updates: swap players between teams
      const upd = {};
      prop.offered.forEach(pid => {
        upd[`teams/${prop.fromTeam}/sq/${pid}`] = null;
        upd[`teams/${aiTid}/sq/${pid}`] = prop.offeredPrices[pid] || 0;
      });
      prop.requested.forEach(pid => {
        upd[`teams/${aiTid}/sq/${pid}`] = null;
        upd[`teams/${prop.fromTeam}/sq/${pid}`] = prop.requestedPrices[pid] || 0;
      });
      upd[`tradeProposals/${prop.id}/status`]     = 'accepted';
      upd[`tradeProposals/${prop.id}/resolvedAt`] = now();
      upd[`tradeDone/${prop.id}`] = { ...prop, status:'accepted', at: now() };
      store.update(upd);
      toast(`🤖 <b>${esc((TEAM_BY_ID[aiTid]||{}).name||aiTid)}</b> accepted your trade! ✓`, 'good');
    } else {
      store.update({
        [`tradeProposals/${prop.id}/status`]:     'declined',
        [`tradeProposals/${prop.id}/resolvedAt`]: now(),
      });
      const reason = starLock ? 'protecting a star player' : 'the offer wasn\'t valuable enough';
      toast(`🤖 <b>${esc((TEAM_BY_ID[aiTid]||{}).name||aiTid)}</b> declined — ${reason}.`, 'warn');
    }
  }, 800 + Math.floor(Math.random() * 1200));
}

function renderTradeTab(s) {
  const mt     = liveTrade.myTeam || myTeam(s);
  liveTrade.myTeam = mt;   // keep in sync when squad changes

  const activeTids   = TEAMS.filter(t => (s.teams[t.id] || {}).on && Object.keys((s.teams[t.id].sq)||{}).length > 0).map(t => t.id);
  const proposals    = Object.values(s.tradeProposals || {});
  const doneList     = Object.values(s.tradeDone      || {}).sort((a,b) => b.at - a.at);
  const sold         = s.sold || {};
  const noPlayers    = activeTids.every(tid => ltPlayersOf(s, tid).length === 0);

  // ── squads column ────────────────────────────────────────────────────
  const squadsHtml = activeTids.length
    ? activeTids.map(tid => {
        const t = TEAM_BY_ID[tid]; if (!t) return '';
        const players = ltPlayersOf(s, tid);
        const isMe    = tid === mt;
        const isAi    = ltIsAi(s, tid);
        return `<div class="trade-squad-card${isMe ? ' open controlled' : ''}" id="ltscard-${tid}">
          <div class="trade-squad-header" data-act="ltToggleSquad" data-tid="${tid}">
            ${badge(tid)}
            <span class="tsh-name">${esc(t.name)}${isMe ? ' <em style="font-size:11px;font-weight:400">(you)</em>' : isAi ? ' <em style="font-size:11px;font-weight:400">🤖 AI</em>' : ''}</span>
            <span class="tsh-count">${players.length}p</span>
            <span class="tsh-chevron">▶</span>
          </div>
          <div class="trade-squad-body">
            ${players.length
              ? players.map(x => `<div class="ts-player">
                  <span class="ts-player-name">${esc(x.p.n)}</span>
                  <span class="ts-player-role">${ROLE_NAME[x.p.role]}${x.p.os?' · OS':''}</span>
                  <span class="ts-player-price">${x.price ? fmt(x.price) : '—'}</span>
                </div>`).join('')
              : '<div class="empty" style="padding:6px 0">No players bought yet</div>'}
          </div>
        </div>`;
      }).join('')
    : '<div class="empty">No players have been bought yet. Trades open once squads are filled.</div>';

  // ── propose form ─────────────────────────────────────────────────────
  let proposeHtml = '';
  if (!mt) {
    // No team — show team picker
    proposeHtml = `
      <div class="card trade-propose-card">
        <div class="h-label">📤 Propose a Trade</div>
        <p class="hint" style="margin-bottom:8px">Pick a team to trade as:</p>
        <div class="trade-team-pick">
          ${activeTids.map(tid => {
            const t = TEAM_BY_ID[tid]; if (!t) return '';
            const ai = ltIsAi(s, tid);
            return `<button class="tt-btn${ai ? ' ai-team' : ''}" data-act="ltControlTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
          }).join('')}
        </div>
      </div>`;
  } else {
    const myPlayers   = ltPlayersOf(s, mt);
    const otherTids   = activeTids.filter(t => t !== mt);
    const theirPlayers = liveTrade.selectedTeam ? ltPlayersOf(s, liveTrade.selectedTeam) : [];
    const aiTarget    = liveTrade.selectedTeam && ltIsAi(s, liveTrade.selectedTeam);
    const canSend     = liveTrade.offerIds.length > 0 && liveTrade.selectedTeam && liveTrade.requestIds.length > 0;
    const activeT     = TEAM_BY_ID[mt];

    proposeHtml = `
      <div class="card trade-propose-card">
        <div class="h-label">📤 Propose a Trade &nbsp;<small style="font-weight:400;font-size:12px">${badge(mt)} ${esc(activeT.name)} <button class="btn ghost" style="font-size:11px;padding:1px 7px;border:1px solid var(--line2)" data-act="ltControlTeam" data-tid="">Change team</button></small></div>

        <div class="trade-step">
          <label class="lbl">1 · Players you offer</label>
          <div class="trade-player-pick">
            ${myPlayers.length
              ? myPlayers.map(x => `<span class="tp-chip${liveTrade.offerIds.includes(x.p.id) ? ' selected' : ''}" data-act="ltToggleOffer" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
              : '<span style="font-size:12px;color:var(--dim)">No players in your squad yet</span>'}
          </div>
        </div>

        <div class="trade-step">
          <label class="lbl">2 · Team to trade with</label>
          <div class="trade-team-pick">
            ${otherTids.map(tid => {
              const t = TEAM_BY_ID[tid]; if (!t) return '';
              const ai = ltIsAi(s, tid);
              return `<button class="tt-btn${liveTrade.selectedTeam === tid ? ' selected' : ''}${ai ? ' ai-team' : ''}" data-act="ltSelectTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
            }).join('')}
          </div>
          ${aiTarget ? `<div class="ai-trade-note">🤖 AI team — proposal will be evaluated and answered instantly.</div>` : ''}
        </div>

        <div class="trade-step">
          <label class="lbl">3 · Players you want from them</label>
          <div class="trade-player-pick">
            ${liveTrade.selectedTeam
              ? (theirPlayers.length
                  ? theirPlayers.map(x => `<span class="tp-chip${liveTrade.requestIds.includes(x.p.id) ? ' selected' : ''}" data-act="ltToggleRequest" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
                  : '<span style="font-size:12px;color:var(--dim)">No players in that squad yet</span>')
              : '<span style="font-size:12px;color:var(--dim)">Select a team first</span>'}
          </div>
        </div>

        <button class="btn big primary" data-act="ltSendTrade" ${canSend ? '' : 'disabled'}>Send Proposal</button>
        <div class="hint" style="margin-top:6px;text-align:center">
          ${canSend
            ? `${liveTrade.offerIds.length} player${liveTrade.offerIds.length>1?'s':''} → ${liveTrade.requestIds.length} player${liveTrade.requestIds.length>1?'s':''}${aiTarget ? ' (AI responds instantly)' : ''}`
            : 'Select players to offer, pick a team, then pick what you want.'}
        </div>
      </div>`;
  }

  // ── release section ──────────────────────────────────────────────────
  let releaseHtml = '';
  if (mt) {
    const myPlayers = ltPlayersOf(s, mt);
    releaseHtml = `
      <div class="card" style="margin-top:10px">
        <div class="h-label">🗑 Release Players</div>
        <p class="hint" style="margin-bottom:8px">Drop players — no return, no compensation.</p>
        <div class="trade-player-pick">
          ${myPlayers.length
            ? myPlayers.map(x => `<span class="tp-chip${liveTrade.releaseIds.includes(x.p.id)?' selected':''}" data-act="ltToggleRelease" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
            : '<span style="font-size:12px;color:var(--dim)">No players to release</span>'}
        </div>
        <button class="btn big danger" data-act="ltRelease" ${liveTrade.releaseIds.length ? '' : 'disabled'} style="margin-top:8px;width:100%">
          Release Selected
        </button>
      </div>`;
  }

  // ── proposals list ───────────────────────────────────────────────────
  const pendingProps = proposals.filter(p => p.status === 'pending');
  const histProps    = proposals.filter(p => p.status !== 'pending').sort((a,b) => (b.resolvedAt||0)-(a.resolvedAt||0)).slice(0,10);

  const propCard = (prop) => {
    const isSender   = prop.fromTeam === mt;
    const isReceiver = prop.toTeam   === mt;
    const canAct     = isReceiver && prop.status === 'pending';
    const canCancel  = isSender   && prop.status === 'pending';
    const offNames = prop.offered.map(id => PMAP[id]?.n || id).join(', ');
    const reqNames = prop.requested.map(id => PMAP[id]?.n || id).join(', ');
    const time = new Date(prop.createdAt).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    return `<div class="prop-card">
      <div class="prop-header">
        ${badge(prop.fromTeam)} <span style="font-size:12px">→</span> ${badge(prop.toTeam)}
        <span class="prop-status ${prop.status}">${prop.status}</span>
        <span style="margin-left:auto;font-size:11px;color:var(--dim)">${esc(time)}</span>
      </div>
      <div class="prop-players">
        <div>Offering: <b>${esc(offNames)}</b></div>
        <div>Wants: <b>${esc(reqNames)}</b></div>
      </div>
      ${canAct ? `<div class="prop-actions">
        <button class="btn sm primary" data-act="ltAccept" data-pid="${prop.id}">✓ Accept</button>
        <button class="btn sm danger"  data-act="ltDecline" data-pid="${prop.id}">✕ Decline</button>
      </div>` : ''}
      ${canCancel ? `<div class="prop-actions">
        <button class="btn sm danger" data-act="ltCancel" data-pid="${prop.id}">Cancel</button>
      </div>` : ''}
    </div>`;
  };

  const proposalsHtml = `
    <div class="card" style="margin-top:10px">
      <div class="h-label">📋 Proposals${pendingProps.length ? ` <span class="tab-badge" style="font-size:11px">${pendingProps.length}</span>` : ''}</div>
      ${pendingProps.length
        ? pendingProps.map(propCard).join('')
        : '<div class="prop-empty">No pending proposals.</div>'}
      ${histProps.length ? `<details style="margin-top:8px"><summary style="font-size:12px;color:var(--dim);cursor:pointer">Past proposals (${histProps.length})</summary><div style="margin-top:6px">${histProps.map(propCard).join('')}</div></details>` : ''}
    </div>`;

  // ── trade log ────────────────────────────────────────────────────────
  const logHtml = `
    <div class="card" style="margin-top:10px">
      <div class="h-label">📜 Trade Log</div>
      ${doneList.length
        ? doneList.map(t => {
            const time = new Date(t.at).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
            const off  = (t.offered   || []).map(id => PMAP[id]?.n || id).join(', ');
            const req  = (t.requested || []).map(id => PMAP[id]?.n || id).join(', ');
            const icon = t.type === 'release' ? '🗑' : '🔄';
            const text = t.type === 'release'
              ? `${badge(t.team)} released <b>${esc((t.players||[]).map(id=>PMAP[id]?.n||id).join(', '))}</b>`
              : `${badge(t.fromTeam)} traded <b>${esc(off)}</b> → ${badge(t.toTeam)} for <b>${esc(req)}</b>`;
            return `<div class="tlog-row"><span class="tlog-icon">${icon}</span><span class="tlog-text">${text}</span><span class="tlog-time">${esc(time)}</span></div>`;
          }).join('')
        : '<div class="tlog-empty">No trades completed yet.</div>'}
    </div>`;

  // ── Complete Auction button (host only) ──────────────────────────────
  const endBtn = isHost()
    ? `<div class="card auction-trade-card" style="margin-top:10px">
        <div class="h-label">Post-auction trade window</div>
        <p>When you complete the auction a 30-minute trade window opens for all teams.</p>
        <button class="btn primary" data-act="endauction"><span class="complete-auction-full">Complete Auction &amp; Open Trade</span><span class="complete-auction-short">Complete &amp; Trade</span></button>
      </div>`
    : '';

  // ── Assemble layout ──────────────────────────────────────────────────
  setHTML($('#tab-trade'), `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start">
      <div>
        <div class="h-label" style="margin-bottom:8px">All Squads</div>
        ${squadsHtml}
      </div>
      <div>
        ${proposeHtml}
        ${releaseHtml}
        ${proposalsHtml}
        ${logHtml}
        ${endBtn}
      </div>
    </div>
  `);
}
function renderSold(s) {
  const l = Object.values(s.log || {}).sort((a, b) => b.t - a.t).slice(0, 40).map(e => {
    if (e.k === 'sold') { const [n, t, pr] = e.m.split('|'); return `<div class="sold-row">${badge(t)} <span><b>${esc(n)}</b></span><em>${fmt(+pr)}</em></div>`; }
    if (e.k === 'unsold') return `<div class="sold-row unsold-row"><span class="x-mark">✕</span> <span>${esc(e.m)}</span><em>Unsold</em></div>`;
    return `<div class="sold-row sys-row">${esc(e.m)}</div>`;
  }).join('');
  setHTML($('#tab-sold'), l || '<div class="empty">Nothing sold yet.</div>');
}
function renderChat(s, el) {
  const l = Object.values(s.chat || {}).sort((a, b) => a.t - b.t).slice(-60);
  const html = l.map(m => `<div class="msg ${m.u === me.uid ? 'me' : ''}"><b>${esc(m.n)}${m.tm ? ' ' + badge(m.tm) : ''}</b> ${esc(m.m)}</div>`).join('') || '<div class="empty">No messages yet.</div>';
  if (el._h !== html) { const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 30; setHTML(el, html); if (atEnd || !el._seen) el.scrollTop = el.scrollHeight; el._seen = 1; }
}
function renderHostCtl(s) {
  const st = s.meta.settings;
  // Timer buttons — visible to everyone, only host clicks work
  const host = isHost();
  const timerBtns = [5, 10, 15, 20, 30].map(v =>
    `<button class="tbtn ${st.timer === v ? 'on' : ''}" ${host ? `data-act="settimer" data-v="${v}"` : 'disabled'} title="${v}s per bid">${v}s</button>`
  ).join('');
  setHTML($('#timerBtns'), timerBtns);

  if (!host) return setHTML($('#hostCtl'), '');
  const paused = s.cur && s.cur.state === 'paused';
  const solo = s.meta.solo, pa = `<button class="btn sm" data-act="${paused ? 'resume' : 'pause'}">${paused ? 'Resume' : 'Pause'}</button>`;
  setHTML($('#hostCtl'), (solo ? '' : '<span class="crown">Host</span>') + pa + (solo ? '' : '<button class="btn sm" data-act="hammer">Sell now</button><button class="btn sm" data-act="skip">Skip</button>') + '<button class="btn sm danger complete-auction-btn" data-act="endauction" title="Complete auction" aria-label="Complete Auction"><span class="complete-auction-full">Complete Auction</span><span class="complete-auction-short">Complete</span></button>');
}
function processReactions(s) {
  Object.entries(s.react || {}).forEach(([u, r]) => { if ((ui.reactSeen[u] || 0) < r.t) { ui.reactSeen[u] = r.t; if (u !== me.uid || true) floatEmoji(r.e, r.n); } });
}

/* ---- 100ms UI ticker: countdown + auto-bid ---- */
function uiTick() {
  const s = state; if (!s || s.meta.status !== 'live' || !s.cur) return;
  const c = s.cur, st = s.meta.settings, t = now(), num = $('#timerNum'), bar = $('#timerBar');
  let rem = 0, total = st.timer * 1000, txt = '--';
  if (c.state === 'bidding') {
    if (t < c.openAt) { rem = total; txt = 'RDY'; }
    else { rem = Math.max(0, c.endsAt - t); txt = Math.ceil(rem / 1000).toString(); }
  } else if (c.state === 'paused') { rem = c.rem || 0; txt = 'II'; }
  else { txt = c.state === 'sold' ? '✓' : '✕'; }
  if (num) num.textContent = txt;
  if (bar) bar.style.width = Math.min(100, rem / total * 100) + '%';
  const urgent = c.state === 'bidding' && t >= c.openAt && rem < 5000;
  if (num) num.classList.toggle('urgent', urgent);
  const tb = document.getElementById('timerBox'); if (tb) tb.classList.toggle('urgent', urgent);
  if (bar) bar.style.background = urgent ? 'var(--red)' : 'var(--orange)';
  if (urgent) { const sec = Math.ceil(rem / 1000); if (sec !== ui.tickSec) { ui.tickSec = sec; sfx.tick(); } } else ui.tickSec = -1;
  const mt = myTeam(s);
  if (ui.auto > 0 && mt && c.state === 'bidding' && t >= c.openAt && c.bidder !== mt && t - ui.autoAt > 350) {
    const p = PMAP[c.pid], req = nextBid(c, p);
    if (req <= ui.auto && !canBid(s, mt, p, req)) { ui.autoAt = t; placeBid(mt, req); }
  }
}

/* ============================================================ RESULTS */
function computeResults(s) {
  const st = s.meta.settings, sold = s.sold || {};
  const teams = TEAMS.filter(t => (s.teams[t.id] || {}).on).map(t => {
    const i = tInfo(s, t.id), r = teamScore(i.pl, st.minSquad);
    return { id: t.id, owner: i.t.owner, bot: !i.t.owner, n: i.n, os: i.os, spent: st.purse - i.purse, purse: i.purse, score: r.score, xi: r.xi, pl: i.pl };
  }).sort((a, b) => b.score - a.score);
  const buys = Object.entries(sold).filter(([, v]) => !v.ret).map(([pid, v]) => ({ p: PMAP[pid], ...v, val: fairValue(PMAP[pid], st.purse) }));
  const sim = simulateSeason(teams, s.meta.seed);
  return { teams, buys, sim };
}
function renderResults(s) {
  if (ui.resultsFor === s.meta.seed + ':' + Object.keys(s.sold || {}).length && $('#resultsBody')._h) return;
  ui.resultsFor = s.meta.seed + ':' + Object.keys(s.sold || {}).length;
  // Save to history once
  if (!ui._histSaved) { ui._histSaved = true; ui._lastHistId = saveAuctionToHistory(s); }
  // Show trade-window button on results topbar
  const tw = $('#btnTradeWindow'); if (tw) { tw.style.display = ''; const e = historyGet(ui._lastHistId); tw.textContent = e && isTradeOpen(e) ? '🔄 Trade Window (Open)' : '🔄 Trade Window'; }
  const { teams, buys, sim } = computeResults(s), mt = myTeam(s), st = s.meta.settings;
  $('#btnAgain').hidden = !isHost();
  const champ = sim.po.champion, me_ = teams.find(t => t.id === mt);
  const rank = teams.findIndex(t => t.id === mt) + 1;
  const top = [...buys].sort((a, b) => b.price - a.price).slice(0, 5);
  const bargains = [...buys].sort((a, b) => (b.val - b.price) - (a.val - a.price)).slice(0, 4);
  const overpays = [...buys].sort((a, b) => (a.val - a.price) - (b.val - b.price)).slice(0, 4);
  const row = (b, x) => `<div class="result-row"><span class="rnum">${b.p.r}</span><div><b>${esc(b.p.n)}</b><small>${ROLE_NAME[b.p.role]}</small></div>${badge(b.team)}<em>${fmt(b.price)}</em>${x || ''}</div>`;
  const po = sim.po, m = x => x ? `${badge(x[0])} vs ${badge(x[1])} → <b>${x[2]}</b>` : '—';
  const html = `
  ${mt && me_ ? `<div class="your-team-banner" style="--c1:${TEAM_BY_ID[mt].c1};--c2:${TEAM_BY_ID[mt].c2}"><div><small>YOUR FRANCHISE</small><h2>${TEAM_BY_ID[mt].name}</h2><p>${verdict(me_.score)} · ranked <b>#${rank}</b> of ${teams.length} · Team rating <b>${me_.score.toFixed(1)}</b></p></div><div class="rank-num">#${rank}</div></div>` : ''}
  <div class="champ-banner"><div class="trophy-icon">№1</div><div><small>SIMULATED SEASON CHAMPIONS</small><h2>${champ ? TEAM_BY_ID[champ].name : '—'}</h2><p>Based on squad strength — ${champ === mt ? 'that’s you!' : 'could your squad have done better?'}</p></div></div>
  <div class="results-grid">
    <div class="card"><h3>Squad leaderboard</h3>${teams.map((t, i) => `<div class="lb-row ${t.id === mt ? 'me' : ''}" data-act="teaminfo" data-t="${t.id}"><span class="lb-pos">${i + 1}</span>${badge(t.id)}<div class="lb-info"><b>${TEAM_BY_ID[t.id].name}</b><small>${t.owner ? esc(((s.members || {})[t.owner] || {}).name || 'Player') : '🤖 AI'} · ${t.n} players · spent ${fmt(t.spent)} · left ${fmt(t.purse)}</small></div><div class="lb-score"><b>${t.score.toFixed(1)}</b><small>${verdict(t.score)}</small></div></div>`).join('')}</div>
    <div class="card"><h3>Season simulation</h3>
      <table class="season-table"><tr><th>#</th><th>Team</th><th>W</th><th>L</th><th>Pts</th></tr>${sim.table.map((r, i) => `<tr class="${i < 4 ? 'q' : ''} ${r.id === mt ? 'me' : ''}"><td>${i + 1}</td><td>${badge(r.id)}</td><td>${r.w}</td><td>${r.l}</td><td><b>${r.pts}</b></td></tr>`).join('')}</table>
      <div class="bracket-box"><div>Qualifier 1: ${m(po.q1)}</div><div>Eliminator: ${m(po.elim)}</div><div>Qualifier 2: ${m(po.q2)}</div><div class="final-match">FINAL: ${m(po.final)}</div></div></div>
    <div class="card"><h3>Most expensive buys</h3>${top.map(b => row(b)).join('') || '—'}
      <h3 style="margin-top:16px">Best bargains</h3>${bargains.map(b => row(b, `<small class="g">+${fmt(Math.max(0, b.val - b.price))}</small>`)).join('') || '—'}
      <h3 style="margin-top:16px">Biggest overpays</h3>${overpays.map(b => row(b, `<small class="r">−${fmt(Math.max(0, b.price - b.val))}</small>`)).join('') || '—'}</div>
    ${me_ ? `<div class="card"><h3>Your best XI</h3>${me_.xi.map((p, i) => `<div class="result-row"><span class="rnum">${p.r}</span><div><b>${esc(p.n)}</b><small>${ROLE_NAME[p.role]}${p.os ? ' · overseas' : ''}</small></div><em>${fmt((s.sold[p.id] || {}).price || 0)}</em></div>`).join('') || '<div class="empty">Not enough players.</div>'}</div>` : ''}
  </div>`;
  setHTML($('#resultsBody'), html);
  if (champ === mt && mt) setTimeout(() => confetti(undefined, 260), 300); else if (rank === 1) setTimeout(() => confetti(), 300);
}
function resultsText(s) {
  const { teams, sim } = computeResults(s);
  return 'IPL Auction results\n' + teams.map((t, i) => `${i + 1}. ${t.id} — ${t.score.toFixed(1)} (${t.n} players, spent ${fmt(t.spent)})`).join('\n') + `\nSimulated champions: ${sim.po.champion || '-'}`;
}

/* ============================================================ DASHBOARD */
const HIST_KEY = 'ipl_history'; // mirrors trade.js — same key
function renderDashboard() {
  const h = historyLoad();
  const el = $('#dashList');
  if (!h.length) {
    setHTML(el, `<div class="dash-empty"><h3>No auctions yet</h3><p class="hint">Play a solo or room auction to see your history here.</p></div>`);
    return;
  }
  setHTML(el, h.map(e => {
    maybeExpireTrade(e.id);
    const entry = historyGet(e.id) || e;
    const open = isTradeOpen(entry);
    const expired = !entry.tradeOpen && entry.tradeExpiry < Date.now();
    const badgeCls = open ? 'open' : expired ? 'expired' : 'closed';
    const badgeTxt = open ? '🟢 Trade Open' : expired ? '🔴 Expired' : '⚫ Closed';
    const mt = entry.myTeam ? TEAM_BY_ID[entry.myTeam] : null;
    const squads = entry.squads || {};
    const myCount = mt ? Object.keys(squads[mt.id] || {}).length : 0;
    const trades = (entry.trades || []).length;
    const date = new Date(entry.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
    return `<div class="dash-card">
      <div class="dash-card-left">
        <div class="dash-card-title">${esc(entry.mode === 'mini' ? 'Mini' : 'Mega')} Auction ${esc(String(entry.year))}${entry.solo ? ' <small>· Solo</small>' : ' <small>· Room ' + esc(entry.code) + '</small>'}</div>
        <div class="dash-card-meta">
          <span>📅 ${esc(date)}</span>
          ${mt ? `<span>${badge(mt.id)} ${esc(mt.name)}</span>` : ''}
          ${mt ? `<span>🏏 ${myCount} players</span>` : ''}
          ${trades ? `<span>🔄 ${trades} trade${trades > 1 ? 's' : ''}</span>` : ''}
        </div>
        <div class="dash-card-badges">
          <span class="trade-badge ${badgeCls}">${badgeTxt}</span>
          ${(entry.proposals || []).filter(p => p.status === 'pending').length ? `<span class="trade-badge open">⏳ ${(entry.proposals || []).filter(p => p.status === 'pending').length} pending</span>` : ''}
        </div>
      </div>
      <div class="dash-actions">
        <button class="btn sm primary" data-act="openTrade" data-hid="${esc(entry.id)}">Trade Window →</button>
        <button class="btn sm danger" data-act="deleteHistory" data-hid="${esc(entry.id)}">Delete</button>
      </div>
    </div>`;
  }).join(''));
}

/* ============================================================ TRADE WINDOW */
let tradeState = { histId: null, myTeam: null, selectedTeam: null, offerIds: [], requestIds: [], releaseIds: [], timerInterval: null };

function openTradeScreen(histId) {
  maybeExpireTrade(histId);
  const entry = historyGet(histId);
  if (!entry) return toast('Auction not found', 'warn');
  tradeState.histId = histId;
  tradeState.myTeam = entry.myTeam;
  tradeState.selectedTeam = null;
  tradeState.offerIds = [];
  tradeState.requestIds = [];
  tradeState.releaseIds = [];
  $('#tradeSeasonPill').textContent = `${entry.mode === 'mini' ? 'Mini' : 'Mega'} ${entry.year}`;
  renderTradeScreen();
  show('trade');
  startTradeTimer(histId);
}

function startTradeTimer(histId) {
  if (tradeState.timerInterval) clearInterval(tradeState.timerInterval);
  function tick() {
    const entry = historyGet(histId); if (!entry) return;
    const rem = Math.max(0, entry.tradeExpiry - Date.now());
    const el = $('#tradeTimer'); if (!el) return;
    if (rem <= 0) {
      el.textContent = '00:00'; el.className = 'trade-timer';
      maybeExpireTrade(histId); renderTradeScreen(); clearInterval(tradeState.timerInterval); return;
    }
    const m = Math.floor(rem / 60000), s = Math.floor((rem % 60000) / 1000);
    el.textContent = String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    el.className = 'trade-timer' + (rem < 300000 ? '' : ' safe');
  }
  tick();
  tradeState.timerInterval = setInterval(tick, 1000);
}

function renderTradeScreen() {
  const histId = tradeState.histId;
  const entry = historyGet(histId); if (!entry) return;
  const open = isTradeOpen(entry);
  const myTid = tradeState.myTeam;

  // Status bar
  const sb = $('#tradeStatusBar');
  if (open) {
    const rem = Math.max(0, entry.tradeExpiry - Date.now());
    const mins = Math.ceil(rem / 60000);
    sb.className = 'trade-status-bar' + (rem < 300000 ? ' warning' : ' open');
    sb.innerHTML = open ? `✅ Trade window is <b>OPEN</b> — closes in ~${mins} min${mins !== 1 ? 's' : ''}. <button class="btn sm danger" data-act="closeTradeNow" style="margin-left:10px">Close window now</button>` : '';
  } else {
    sb.className = 'trade-status-bar closed';
    sb.innerHTML = '🔒 Trade window is <b>CLOSED</b>. No more trades can be proposed.';
  }

  // Squads
  renderTradeSquads(entry, myTid, open);
  // Propose form
  renderProposeForm(entry, myTid, open);
  // Release picker
  renderReleasePicker(entry, myTid, open);
  // Proposals list
  renderProposalsList(entry, myTid, open);
  // Log
  renderTradeLog(entry);
}

function squadPlayersOf(entry, tid) {
  return Object.entries(entry.squads[tid] || {}).map(([pid, price]) => ({ p: PMAP[+pid], price: +price })).filter(x => x.p).sort((a, b) => b.p.r - a.p.r);
}

function isAiTeam(entry, tid) {
  // A team is AI if it has no human owner recorded in the history entry
  const owners = entry.owners || {};
  return !owners[tid];
}

function renderTradeSquads(entry, myTid, open) {
  const activeTids = Object.keys(entry.squads);
  setHTML($('#tradeSquadsList'), activeTids.map(tid => {
    const t = TEAM_BY_ID[tid]; if (!t) return '';
    const players = squadPlayersOf(entry, tid);
    const isMe = tid === myTid;
    const isAi = isAiTeam(entry, tid) && !isMe;
    return `<div class="trade-squad-card${isMe ? ' open controlled' : ''}" id="tscard-${tid}">
      <div class="trade-squad-header" data-act="toggleSquad" data-tid="${tid}">
        ${badge(tid)}<span class="tsh-name">${esc(t.name)}${isMe ? ' <em style="font-size:11px;font-weight:400">(you)</em>' : isAi ? ' <em style="font-size:11px;font-weight:400">🤖 AI</em>' : ''}</span>
        <span class="tsh-count">${players.length}p</span>
        <span class="tsh-chevron">▶</span>
      </div>
      <div class="trade-squad-body">
        ${players.length ? players.map(x => `
          <div class="ts-player">
            <span class="ts-player-name">${esc(x.p.n)}</span>
            <span class="ts-player-role">${ROLE_NAME[x.p.role]}${x.p.os ? ' · OS' : ''}</span>
            <span class="ts-player-price">${x.price ? fmt(x.price) : '—'}</span>
          </div>`).join('') : '<div class="empty" style="padding:8px 0">No players</div>'}
      </div>
    </div>`;
  }).join(''));
}

function renderProposeForm(entry, myTid, open) {
  const card = $('#tradeProposeCard'); if (!card) return;
  const banner  = $('#tradeControlBanner');
  const inner   = $('#tradeProposeInner');

  // If trade window is closed → grey everything out
  if (!open) {
    card.style.opacity = '0.45';
    card.style.pointerEvents = 'none';
    if (banner)  banner.style.display  = 'none';
    if (inner)   inner.style.display   = '';
    $('#tradeProposeHint').textContent = 'Trade window is closed.';
    return;
  }

  card.style.opacity = '';
  card.style.pointerEvents = '';

  // No team assigned (spectator or no-team-selected) → show team-control picker
  if (!myTid) {
    if (banner) banner.style.display = '';
    if (inner)  inner.style.display  = 'none';
    const allTids = Object.keys(entry.squads);
    setHTML($('#tradeControlPick'), allTids.map(tid => {
      const t = TEAM_BY_ID[tid]; if (!t) return '';
      const ai = isAiTeam(entry, tid);
      return `<button class="tt-btn${ai ? ' ai-team' : ''}" data-act="controlTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
    }).join(''));
    return;
  }

  // Normal flow — team is set
  if (banner) banner.style.display = 'none';
  if (inner)  inner.style.display  = '';

  // Active-team indicator with change button
  const activeT = TEAM_BY_ID[myTid];
  if (activeT) {
    const hLabel = card.querySelector('.h-label');
    if (hLabel) hLabel.innerHTML = `📤 Propose a Trade &nbsp;<small style="font-weight:400;font-size:12px">${badge(myTid)} ${esc(activeT.name)} <button class="btn ghost" style="font-size:11px;padding:1px 7px;border:1px solid var(--line2)" data-act="controlTeam" data-tid="">Change team</button></small>`;
  }

  // Offer picker chips (my players)
  const myPlayers = squadPlayersOf(entry, myTid);
  setHTML($('#tradeOfferPick'), myPlayers.length
    ? myPlayers.map(x => `<span class="tp-chip${tradeState.offerIds.includes(x.p.id) ? ' selected' : ''}" data-act="toggleOffer" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
    : '<span style="font-size:12px;color:var(--dim)">No players in your squad</span>');

  // Team picker
  const otherTeams = Object.keys(entry.squads).filter(t => t !== myTid);
  setHTML($('#tradeTeamPick'), otherTeams.map(tid => {
    const t = TEAM_BY_ID[tid]; if (!t) return '';
    const ai = isAiTeam(entry, tid);
    return `<button class="tt-btn${tradeState.selectedTeam === tid ? ' selected' : ''}${ai ? ' ai-team' : ''}" data-act="selectTradeTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
  }).join(''));

  // AI note when an AI team is selected
  const aiSelected = tradeState.selectedTeam && isAiTeam(entry, tradeState.selectedTeam);
  const aiNoteEl = $('#tradeAiNote');
  if (aiNoteEl) {
    if (aiSelected) {
      aiNoteEl.style.display = '';
      aiNoteEl.textContent = '🤖 This is an AI team — your proposal will be auto-evaluated and responded to instantly based on player ratings and team needs.';
    } else {
      aiNoteEl.style.display = 'none';
    }
  }

  // Request picker (selected team's players)
  if (tradeState.selectedTeam) {
    const theirPlayers = squadPlayersOf(entry, tradeState.selectedTeam);
    setHTML($('#tradeRequestPick'), theirPlayers.length
      ? theirPlayers.map(x => `<span class="tp-chip${tradeState.requestIds.includes(x.p.id) ? ' selected' : ''}" data-act="toggleRequest" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
      : '<span style="font-size:12px;color:var(--dim)">No players to request</span>');
  } else {
    setHTML($('#tradeRequestPick'), '<span style="font-size:12px;color:var(--dim)">Select a team first</span>');
  }

  // Hint
  const canSend = tradeState.offerIds.length > 0 && tradeState.selectedTeam && tradeState.requestIds.length > 0;
  const aiTarget = tradeState.selectedTeam && isAiTeam(entry, tradeState.selectedTeam);
  $('#tradeProposeHint').textContent = canSend
    ? `Ready to propose: ${tradeState.offerIds.length} player${tradeState.offerIds.length > 1 ? 's' : ''} → ${tradeState.requestIds.length} player${tradeState.requestIds.length > 1 ? 's' : ''}${aiTarget ? ' (AI will respond instantly)' : ''}`
    : 'Select players to offer, pick a team, then pick what you want.';
  const btn = $('#btnSendTrade'); if (btn) btn.disabled = !canSend;
}

/* AI evaluates a trade proposal and auto-accepts or declines it.
   Decision logic: accept if the total rating of received players >= offered players × threshold,
   also weighing role diversity and overseas balance. */
function aiRespondToProposal(histId, propId) {
  const entry = historyGet(histId);
  if (!entry) return;
  const prop = (entry.proposals || []).find(p => p.id === propId);
  if (!prop || prop.status !== 'pending') return;

  const aiTid = prop.toTeam;   // AI is the receiver
  const offered   = prop.offered.map(id => PMAP[id]).filter(Boolean);   // what human gives AI
  const requested = prop.requested.map(id => PMAP[id]).filter(Boolean); // what human wants from AI

  if (!offered.length || !requested.length) {
    proposalResolve(histId, propId, false);
    return;
  }

  // Sum of ratings
  const sumRating = arr => arr.reduce((a, p) => a + (p.r || 0), 0);
  const offeredRating   = sumRating(offered);
  const requestedRating = sumRating(requested);

  // AI accepts if the trade is fair (what it receives ≥ 90% of what it gives away)
  // AND it's not dumping a highly rated player (>88) for a lesser one
  const fairnessRatio = requestedRating > 0 ? offeredRating / requestedRating : 0;
  const starProtection = requested.some(p => (p.r || 0) >= 88) && offeredRating < requestedRating;

  // Role-need bonus: AI slightly favours accepting if it needs the offered role
  const aiSquad = Object.keys(entry.squads[aiTid] || {}).map(id => PMAP[+id]).filter(Boolean);
  const roleCounts = { B: 0, W: 0, A: 0, P: 0, S: 0 };
  aiSquad.forEach(p => { if (roleCounts[p.role] !== undefined) roleCounts[p.role]++; });
  const needBonus = offered.some(p => {
    const lo = { B: 5, W: 2, A: 4, P: 5, S: 3 }[p.role] || 4;
    return (roleCounts[p.role] || 0) < lo;
  }) ? 0.06 : 0;

  // Threshold: AI requires at least 90% value back (plus need bonus can nudge it)
  const threshold = 0.90 - needBonus;
  const accept = !starProtection && fairnessRatio >= threshold;

  // Small delay so it feels like the AI is "thinking"
  const delay = 800 + Math.floor(Math.random() * 1200);
  setTimeout(() => {
    const ok = proposalResolve(histId, propId, accept);
    if (!ok) return;
    const aiTeamName = (TEAM_BY_ID[aiTid] || {}).name || aiTid;
    if (accept) {
      toast(`🤖 <b>${esc(aiTeamName)}</b> accepted your trade! ✓`, 'good');
    } else {
      const reason = starProtection
        ? `protecting a star player`
        : `the offer wasn't valuable enough`;
      toast(`🤖 <b>${esc(aiTeamName)}</b> declined — ${reason}.`, 'warn');
    }
    renderTradeScreen();
  }, delay);
}

function renderReleasePicker(entry, myTid, open) {
  const wrap = $('#tradeReleasePick'); if (!wrap) return;
  const btn  = $('#btnRelease');
  if (!open) {
    setHTML(wrap, '<span style="font-size:12px;color:var(--dim)">Trade window is closed.</span>');
    if (btn) btn.disabled = true;
    return;
  }
  if (!myTid) {
    setHTML(wrap, '<span style="font-size:12px;color:var(--dim)">Select a team above first.</span>');
    if (btn) btn.disabled = true;
    return;
  }
  const myPlayers = squadPlayersOf(entry, myTid);
  setHTML(wrap, myPlayers.length
    ? myPlayers.map(x => `<span class="tp-chip${tradeState.releaseIds.includes(x.p.id) ? ' selected' : ''}" data-act="toggleRelease" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
    : '<span style="font-size:12px;color:var(--dim)">No players</span>');
  if (btn) btn.disabled = tradeState.releaseIds.length === 0;
}

function renderProposalsList(entry, myTid, open) {
  const props = (entry.proposals || []).slice().reverse();
  if (!props.length) {
    setHTML($('#tradeProposalsList'), '<div class="prop-empty">No proposals yet.</div>');
    return;
  }
  setHTML($('#tradeProposalsList'), props.map(prop => {
    const fromT = TEAM_BY_ID[prop.fromTeam], toT = TEAM_BY_ID[prop.toTeam];
    const offNames = prop.offered.map(id => PMAP[id]?.n || id).join(', ');
    const reqNames = prop.requested.map(id => PMAP[id]?.n || id).join(', ');
    const isMeSender   = prop.fromTeam === myTid;
    const isMeReceiver = prop.toTeam   === myTid;
    const canAct    = prop.status === 'pending' && isMeReceiver && open;
    const canCancel = prop.status === 'pending' && isMeSender   && open;
    const time = new Date(prop.createdAt).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    return `<div class="prop-card">
      <div class="prop-header">
        ${badge(prop.fromTeam)} <span style="font-size:12px">→</span> ${badge(prop.toTeam)}
        <span class="prop-status ${prop.status}">${prop.status}</span>
        <span class="prop-direction" style="margin-left:auto">${esc(time)}</span>
      </div>
      <div class="prop-players">
        <div>Offering: <b>${esc(offNames)}</b></div>
        <div>Wants: <b>${esc(reqNames)}</b></div>
      </div>
      ${canAct ? `<div class="prop-actions">
        <button class="btn sm primary" data-act="acceptProp" data-pid="${prop.id}">✓ Accept</button>
        <button class="btn sm danger" data-act="declineProp" data-pid="${prop.id}">✕ Decline</button>
      </div>` : ''}
      ${canCancel ? `<div class="prop-actions"><button class="btn sm danger" data-act="cancelProp" data-pid="${prop.id}">Cancel proposal</button></div>` : ''}
    </div>`;
  }).join(''));
}

function renderTradeLog(entry) {
  const trades = (entry.trades || []).slice().reverse();
  if (!trades.length) { setHTML($('#tradeLog'), '<div class="tlog-empty">No trades completed yet.</div>'); return; }
  setHTML($('#tradeLog'), trades.map(t => {
    const time = new Date(t.at).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    let icon = '🔄', text = '';
    if (t.type === 'release') {
      const names = (t.players || []).map(id => PMAP[id]?.n || id).join(', ');
      icon = '🗑';
      text = `${badge(t.team)} released <b>${esc(names)}</b>`;
    } else {
      const off = (t.offered || []).map(id => PMAP[id]?.n || id).join(', ');
      const req = (t.requested || []).map(id => PMAP[id]?.n || id).join(', ');
      text = `${badge(t.fromTeam)} traded <b>${esc(off)}</b> → ${badge(t.toTeam)} for <b>${esc(req)}</b>`;
    }
    return `<div class="tlog-row"><span class="tlog-icon">${icon}</span><span class="tlog-text">${text}</span><span class="tlog-time">${esc(time)}</span></div>`;
  }).join(''));
}
function teamModal(tid) {
  const s = state, st = s.meta.settings, i = tInfo(s, tid), t = TEAM_BY_ID[tid], sold = s.sold || {};
  const rows = i.pl.sort((a, b) => b.r - a.r).map(p => `<div class="result-row"><span class="rnum">${p.r}</span><div><b>${esc(p.n)}</b><small>${ROLE_NAME[p.role]}${p.os ? ' · ' + p.nat : ''}</small></div><em>${fmt((sold[p.id] || {}).price || 0)}</em></div>`).join('');
  openModal(`<div class="modal-team-head" style="--c1:${t.c1};--c2:${t.c2}">${badge(tid, 'lg')}<div><h2>${t.name}</h2><small>${esc(teamLabel(s, tid).split('—')[1] || (i.t.bot ? 'AI franchise' : ''))}</small></div></div>
    <div class="squad-stat-row"><div><small>Purse left</small><b>${fmt(i.purse)}</b></div><div><small>Squad</small><b>${i.n}/${st.maxSquad}</b></div><div><small>Overseas</small><b>${i.os}/${st.maxOS}</b></div></div>
    <div class="modal-list">${rows || '<div class="empty">No players bought yet.</div>'}</div>`);
}
function rulesModal() {
  openModal(`<h2>How it works</h2><ul class="modal-rules">
  <li><b>Goal:</b> build the strongest squad within your purse. Each franchise starts with the purse set by the host (default ₹120 Cr).</li>
  <li><b>Bidding:</b> press <b>BID</b> to raise by the official IPL increment — ₹5 L (up to ₹1 Cr) · ₹10 L (₹1–2 Cr) · ₹20 L (₹2–5 Cr) · ₹25 L (above ₹5 Cr). Every bid resets the clock.</li>
  <li><b>Squad rules:</b> min/max squad size and an overseas cap apply. You must always keep ₹20L for each slot you still need to reach the minimum.</li>
  <li><b>Auto-bid:</b> set a limit in lakh and the game bids for you each time you’re outbid, up to that limit.</li>
  <li><b>Watchlist:</b> star players in “Up Next” to get an alert when they’re on the block.</li>
  <li><b>Sets:</b> Marquee → Batters → Keepers → All-rounders → Pacers → Spinners → Uncapped. Unsold players return in an <b>accelerated round</b>.</li>
  <li><b>AI franchises</b> value players by rating, squad needs and budget — and each has its own personality.</li>
  <li><b>Result:</b> each squad gets a rating from its best XI, depth and balance, then a full season is simulated.</li>
  <li><b>Host powers:</b> pause, sell-now, skip, end. If the host disconnects, another player takes over automatically.</li></ul>`);
}

/* ============================================================ EVENTS */
const actions = {
  solo: () => openModeFlow('solo'), create: () => openModeFlow('create'),
  pickmode: d => { ui.mode = d.mode; renderYears(); show('years'); },
  pickyear: d => { ui.year = +d.year; ui.retFilter = ''; renderRetentionScreen(); show('retention'); },
  backmode: () => show('mode'), backyears: () => show('years'), cancelmode: () => show('home'),
  filterRetTeam: d => {
    ui.retFilter = d.tid || '';
    const res = resolveRetentions(ui.mode, ui.year);
    renderRetFilterRow(res, ui.retFilter);
    applyRetFilter(res, ui.retFilter);
  },
  golobby: () => ui.flow === 'create' ? createRoom() : startSolo(),
  showret: showRetentions,
  join: () => joinRoom(), leave: () => { if (confirm('Leave this room?')) leaveRoom(); },
  rejoin: () => { const l = LS.get('last'); if (!l) return; if (l.solo) return toast('Solo games cannot be resumed after leaving', 'warn'); $('#nameInput').value = $('#nameInput').value || me.name; joinRoom(l.code); },
  rules: rulesModal, closemodal: closeModal,
  copylink: () => { const u = location.origin + location.pathname + '?room=' + state.meta.code; navigator.clipboard?.writeText(state.meta.solo ? 'Solo game' : u).then(() => toast('Invite link copied — code ' + state.meta.code), () => prompt('Copy this link', u)); },
  claim: d => claimTeam(d.t),
  addbot: d => store.update({ [`teams/${d.t}/bot`]: true, [`teams/${d.t}/off`]: null }),
  botoff: d => store.update({ [`teams/${d.t}/bot`]: null }),
  teamoff: d => store.update({ [`teams/${d.t}/off`]: true }),
  teamon: d => store.update({ [`teams/${d.t}/off`]: null }),
  fillbots: () => { const u = {}; TEAMS.forEach(t => { const x = state.teams[t.id] || {}; if (!x.owner && !x.off) u[`teams/${t.id}/bot`] = true; }); store.update(u); },
  clearbots: () => { const u = {}; TEAMS.forEach(t => u[`teams/${t.id}/bot`] = null); store.update(u); },
  start: startGame,
  settimer: d => { if (!isHost()) return; store.update({ 'meta/settings/timer': +d.v }); },
  bid: async (d) => {
    const s = state, c = s.cur, mt = myTeam(s); if (!c || !mt) return;
    const amt = +d.amt, p = PMAP[c.pid], err = canBid(s, mt, p, amt);
    if (err) return toast(err, 'warn');
    sfx.bid(); const ok = await placeBid(mt, amt); if (!ok) toast('Too late — you were outbid or time ran out', 'warn');
  },
  watch: d => toggleWatch(+d.p), watchcur: () => state.cur && toggleWatch(state.cur.pid),
  mview: d => { document.body.dataset.mview = d.v; $$('.mnav button').forEach(b => b.classList.toggle('on', b.dataset.v === d.v)); window.scrollTo(0, 0); },
  tab: d => {
    ui.tab = d.tab;
    $$('.auction-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === d.tab));
    $$('[id^="tab-"]').forEach(b => b.classList.toggle('on', b.id === 'tab-' + d.tab));
    if (d.tab === 'activity') { actCount = 0; const ab = $('#actBadge'); if (ab) ab.textContent = '0'; }
    if (d.tab === 'settings') { const el = $('#chatAuction'); if (el) el.scrollTop = el.scrollHeight; }
  },
  teaminfo: d => teamModal(d.t),
  mute: () => { muted = !muted; LS.set('mute', muted); $('#btnMute').textContent = muted ? 'Sound off' : 'Sound on'; },
  react: d => { store.update({ ['react/' + me.uid]: { e: d.e, t: now(), n: me.name } }); },
  pause: () => store.tx('cur', c => { if (!c || c.state !== 'bidding') return; c.rem = Math.max(0, c.endsAt - now()); c.state = 'paused'; return c; }),
  resume: () => store.tx('cur', c => { if (!c || c.state !== 'paused') return; c.state = 'bidding'; c.endsAt = now() + (c.rem || 5000); c.openAt = Math.min(c.openAt, now()); return c; }),
  hammer: () => store.tx('cur', c => { if (!c || c.state !== 'bidding' || !c.bidder) return; c.endsAt = now(); return c; }),
  skip: () => store.tx('cur', c => { if (!c || (c.state !== 'bidding' && c.state !== 'paused')) return; c.bidder = null; c.endsAt = now(); c.state = 'bidding'; return c; }),
  endauction: () => { if (!isHost()) return; if (confirm('Complete the auction now and open the trade window?')) store.update({ 'meta/status': 'done' }); },
  share: () => navigator.clipboard?.writeText(resultsText(state)).then(() => toast('Results copied', 'good')),
  again: () => { const u = { 'meta/status': 'lobby', cur: null, unsold: null, sold: null, log: null, order: null, idx: 0, 'meta/seed': Math.floor(Math.random() * 2 ** 31) }; TEAMS.forEach(t => { u[`teams/${t.id}/on`] = false; u[`teams/${t.id}/sq`] = null; u[`teams/${t.id}/purse`] = state.meta.settings.purse; }); store.update(u); },
  // Dashboard
  dashboard: () => { renderDashboard(); show('dashboard'); },
  goHome:    () => show('home'),
  clearHistory: () => { if (confirm('Delete all auction history?')) { try { const h = historyLoad(); h.forEach(e => {}); localStorage.setItem(HIST_KEY, JSON.stringify([])); } catch {} renderDashboard(); } },
  deleteHistory: d => { if (!confirm('Delete this auction from history?')) return; const h = historyLoad().filter(e => e.id !== d.hid); historySave(h); renderDashboard(); },
  // Trade from results screen
  openTradeWindow: () => {
    const hid = ui._lastHistId;
    if (!hid) return toast('No auction history found', 'warn');
    openTradeScreen(hid);
  },
  // Trade from auction screen (post-auction)
  openTradeFromAuction: () => {
    const hid = ui._lastHistId;
    if (!hid) return toast('Finish the auction first', 'warn');
    openTradeScreen(hid);
  },
  backToDash: () => { if (tradeState.timerInterval) clearInterval(tradeState.timerInterval); renderDashboard(); show('dashboard'); },
  // Squad accordion toggle
  toggleSquad: d => {
    const card = document.getElementById('tscard-' + d.tid);
    if (card) card.classList.toggle('open');
  },
  // Trade propose
  toggleOffer: d => {
    const pid = +d.pid;
    tradeState.offerIds = tradeState.offerIds.includes(pid) ? tradeState.offerIds.filter(x => x !== pid) : [...tradeState.offerIds, pid];
    renderProposeForm(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  selectTradeTeam: d => {
    tradeState.selectedTeam = d.tid; tradeState.requestIds = [];
    renderProposeForm(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  controlTeam: d => {
    // Let spectator (or anyone) take control of a team for trading
    // d.tid === '' means "change team" (go back to picker)
    tradeState.myTeam = d.tid || null;
    tradeState.offerIds = [];
    tradeState.requestIds = [];
    tradeState.releaseIds = [];
    tradeState.selectedTeam = null;
    renderTradeScreen();
  },
  toggleRequest: d => {
    const pid = +d.pid;
    tradeState.requestIds = tradeState.requestIds.includes(pid) ? tradeState.requestIds.filter(x => x !== pid) : [...tradeState.requestIds, pid];
    renderProposeForm(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  sendTrade: () => {
    const { histId, myTeam, selectedTeam, offerIds, requestIds } = tradeState;
    if (!offerIds.length || !selectedTeam || !requestIds.length) return toast('Select players and a team first', 'warn');
    const prop = proposalCreate(histId, myTeam, selectedTeam, [...offerIds], [...requestIds]);
    if (!prop) return toast('Could not create proposal', 'bad');
    tradeState.offerIds = []; tradeState.requestIds = []; tradeState.selectedTeam = null;
    // If the target team is AI, auto-respond
    const entry = historyGet(histId);
    if (entry && isAiTeam(entry, selectedTeam)) {
      toast('📨 Proposal sent to AI team — waiting for response…', '');
      aiRespondToProposal(histId, prop.id);
    } else {
      toast('Proposal sent!', 'good');
    }
    renderTradeScreen();
  },
  acceptProp: d => {
    const ok = proposalResolve(tradeState.histId, d.pid, true);
    if (ok) toast('Trade accepted! ✓', 'good'); else toast('Could not accept', 'warn');
    renderTradeScreen();
  },
  declineProp: d => {
    proposalResolve(tradeState.histId, d.pid, false);
    toast('Proposal declined.', '');
    renderTradeScreen();
  },
  cancelProp: d => {
    proposalResolve(tradeState.histId, d.pid, false);
    toast('Proposal cancelled.', '');
    renderTradeScreen();
  },
  // Release
  toggleRelease: d => {
    const pid = +d.pid;
    tradeState.releaseIds = tradeState.releaseIds.includes(pid) ? tradeState.releaseIds.filter(x => x !== pid) : [...tradeState.releaseIds, pid];
    renderReleasePicker(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  releasePlayers: () => {
    if (!tradeState.releaseIds.length) return toast('Select players to release first', 'warn');
    const names = tradeState.releaseIds.map(id => PMAP[id]?.n || id).join(', ');
    if (!confirm(`Release ${names} from your squad? This cannot be undone.`)) return;
    proposalRelease(tradeState.histId, tradeState.myTeam, [...tradeState.releaseIds]);
    tradeState.releaseIds = [];
    toast('Players released.', 'good');
    renderTradeScreen();
  },
  closeTradeNow: () => {
    if (!confirm('Close the trade window early? No more trades can be proposed.')) return;
    closeTradeWindow(tradeState.histId);
    renderTradeScreen();
    if (tradeState.timerInterval) clearInterval(tradeState.timerInterval);
    $('#tradeTimer').textContent = 'CLOSED';
  },

  // ── Live in-auction trade actions ──────────────────────────────────
  ltControlTeam: d => {
    liveTrade.myTeam = d.tid || null;
    ltReset();
    if (state) renderTradeTab(state);
  },
  ltToggleSquad: d => {
    const card = document.getElementById('ltscard-' + d.tid);
    if (card) card.classList.toggle('open');
  },
  ltToggleOffer: d => {
    const pid = +d.pid;
    liveTrade.offerIds = liveTrade.offerIds.includes(pid)
      ? liveTrade.offerIds.filter(x => x !== pid)
      : [...liveTrade.offerIds, pid];
    if (state) renderTradeTab(state);
  },
  ltSelectTeam: d => {
    liveTrade.selectedTeam = d.tid;
    liveTrade.requestIds   = [];
    if (state) renderTradeTab(state);
  },
  ltToggleRequest: d => {
    const pid = +d.pid;
    liveTrade.requestIds = liveTrade.requestIds.includes(pid)
      ? liveTrade.requestIds.filter(x => x !== pid)
      : [...liveTrade.requestIds, pid];
    if (state) renderTradeTab(state);
  },
  ltToggleRelease: d => {
    const pid = +d.pid;
    liveTrade.releaseIds = liveTrade.releaseIds.includes(pid)
      ? liveTrade.releaseIds.filter(x => x !== pid)
      : [...liveTrade.releaseIds, pid];
    if (state) renderTradeTab(state);
  },
  ltSendTrade: () => {
    const s = state; if (!s) return;
    const { myTeam, selectedTeam, offerIds, requestIds } = liveTrade;
    if (!offerIds.length || !selectedTeam || !requestIds.length)
      return toast('Select players and a team first', 'warn');

    // Collect the prices so AI responder (and log) can see them
    const offeredPrices   = {};
    const requestedPrices = {};
    offerIds.forEach(pid   => { offeredPrices[pid]   = (s.teams[myTeam]?.sq||{})[pid]   || 0; });
    requestIds.forEach(pid => { requestedPrices[pid] = (s.teams[selectedTeam]?.sq||{})[pid] || 0; });

    const propId = now() + '_' + Math.random().toString(36).slice(2, 6);
    const prop = {
      id: propId, fromTeam: myTeam, toTeam: selectedTeam,
      offered: [...offerIds], requested: [...requestIds],
      offeredPrices, requestedPrices,
      status: 'pending', createdAt: now(),
    };

    store.update({ [`tradeProposals/${propId}`]: prop });
    ltReset();

    if (ltIsAi(s, selectedTeam)) {
      toast('📨 Proposal sent to AI team — waiting for response…', '');
      ltAiRespond(s, prop);
    } else {
      toast('Proposal sent!', 'good');
    }
    renderTradeTab(s);
  },
  ltAccept: d => {
    const s = state; if (!s) return;
    const prop = (s.tradeProposals || {})[d.pid];
    if (!prop || prop.status !== 'pending') return toast('Proposal no longer active', 'warn');
    // Swap squads in live state
    const upd = {};
    prop.offered.forEach(pid => {
      upd[`teams/${prop.fromTeam}/sq/${pid}`] = null;
      upd[`teams/${prop.toTeam}/sq/${pid}`]   = prop.offeredPrices?.[pid] || 0;
    });
    prop.requested.forEach(pid => {
      upd[`teams/${prop.toTeam}/sq/${pid}`]   = null;
      upd[`teams/${prop.fromTeam}/sq/${pid}`] = prop.requestedPrices?.[pid] || 0;
    });
    upd[`tradeProposals/${d.pid}/status`]     = 'accepted';
    upd[`tradeProposals/${d.pid}/resolvedAt`] = now();
    upd[`tradeDone/${d.pid}`] = { ...prop, status:'accepted', at: now() };
    store.update(upd);
    toast('Trade accepted! ✓', 'good');
  },
  ltDecline: d => {
    store.update({
      [`tradeProposals/${d.pid}/status`]:     'declined',
      [`tradeProposals/${d.pid}/resolvedAt`]: now(),
    });
    toast('Proposal declined.', '');
  },
  ltCancel: d => {
    store.update({
      [`tradeProposals/${d.pid}/status`]:     'declined',
      [`tradeProposals/${d.pid}/resolvedAt`]: now(),
    });
    toast('Proposal cancelled.', '');
  },
  ltRelease: () => {
    const s = state; if (!s) return;
    const { myTeam, releaseIds } = liveTrade;
    if (!releaseIds.length) return toast('Select players to release first', 'warn');
    const names = releaseIds.map(id => PMAP[id]?.n || id).join(', ');
    if (!confirm(`Release ${names}? This cannot be undone.`)) return;
    const upd = {};
    releaseIds.forEach(pid => { upd[`teams/${myTeam}/sq/${pid}`] = null; });
    const relId = now() + '_rel';
    upd[`tradeDone/${relId}`] = { id: relId, type:'release', team: myTeam, players:[...releaseIds], at: now() };
    store.update(upd);
    liveTrade.releaseIds = [];
    toast('Players released.', 'good');
  },
};
function toggleWatch(id) { ui.watch.has(id) ? ui.watch.delete(id) : ui.watch.add(id); LS.set('watch', [...ui.watch]); if (state) onState(state); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) { if (e.target.id === 'modal') closeModal(); return; }
  e.stopPropagation(); const fn = actions[el.dataset.act]; if (fn) fn(el.dataset, e);
});
document.addEventListener('change', e => {
  const el = e.target.closest('[data-set]'); if (!el || !isHost()) return;
  let v = el.type === 'checkbox' ? el.checked : el.value; if (el.dataset.num) v = Number(v);
  const upd = { ['meta/settings/' + el.dataset.set]: v };
  if (el.dataset.set === 'minSquad' && v > state.meta.settings.maxSquad) upd['meta/settings/maxSquad'] = v;
  if (el.dataset.set === 'maxSquad' && v < state.meta.settings.minSquad) upd['meta/settings/minSquad'] = v;
  store.update(upd);
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-chat]'); if (!f) return; e.preventDefault();
  const inp = f.querySelector('input'), m = inp.value.trim().slice(0, 140); if (!m || !state) return; inp.value = '';
  store.update({ ['chat/' + logKey()]: { t: now(), u: me.uid, n: me.name, tm: myTeam(state) || null, m } });
});
$('#autoMax').addEventListener('input', e => { ui.auto = Math.max(0, Number(e.target.value) || 0); if (state && state.cur) renderActions(state); });
$('#codeInput').addEventListener('input', e => e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
$('#codeInput').addEventListener('keydown', e => { if (e.key === 'Enter') joinRoom(); });
$('#nameInput').addEventListener('keydown', e => { if (e.key === 'Enter') openModeFlow('solo'); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.code === 'Space' && state && state.meta.status === 'live' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); const b = $('#btnBid'); if (!b.disabled) b.click(); }
});

/* ============================================================ BOOT */
function refreshHome() {
  $('#nameInput').value = me.name;
  const last = LS.get('last'); $('#btnRejoin').hidden = !(last && !last.solo && roomExists(last.code));
  $('#fbStatus').innerHTML = 'Rooms are stored in this browser. Open a second tab or window to play against a friend on the same device.';
  $('#btnMute').textContent = muted ? 'Sound off' : 'Sound on';
}
document.body.dataset.mview = 'auction';
cleanOldRooms(); refreshHome();
const qs = new URLSearchParams(location.search).get('room');
if (qs) { $('#codeInput').value = qs.toUpperCase().slice(0, 5); if (me.name) setTimeout(() => joinRoom(qs), 300); else toast('Enter your name and press Join', 'good'); }
window.__ipl = { get state() { return state; }, actions, PLAYERS };   // handy for debugging in the console
})();