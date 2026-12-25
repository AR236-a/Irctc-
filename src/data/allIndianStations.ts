import { Station, Train, CoachClass, QuotaType, StationHalt, ClassFareAvailability } from '../types';
import { INITIAL_TRAINS } from './trainsData';

export const ALL_INDIAN_STATIONS: Station[] = [
  // Delhi NCR
  { code: 'NDLS', name: 'New Delhi', city: 'New Delhi', state: 'Delhi', platforms: 16 },
  { code: 'DLI', name: 'Old Delhi Junction', city: 'Delhi', state: 'Delhi', platforms: 16 },
  { code: 'NZM', name: 'Hazrat Nizamuddin', city: 'New Delhi', state: 'Delhi', platforms: 9 },
  { code: 'ANVT', name: 'Anand Vihar Terminal', city: 'Delhi', state: 'Delhi', platforms: 7 },
  { code: 'DEE', name: 'Delhi Sarai Rohilla', city: 'Delhi', state: 'Delhi', platforms: 7 },
  { code: 'DEC', name: 'Delhi Cantt', city: 'New Delhi', state: 'Delhi', platforms: 4 },
  { code: 'DSA', name: 'Delhi Shahdara Junction', city: 'Delhi', state: 'Delhi', platforms: 4 },
  { code: 'GZB', name: 'Ghaziabad Junction', city: 'Ghaziabad', state: 'Uttar Pradesh', platforms: 6 },
  { code: 'FDB', name: 'Faridabad', city: 'Faridabad', state: 'Haryana', platforms: 4 },
  { code: 'GGN', name: 'Gurugram', city: 'Gurugram', state: 'Haryana', platforms: 3 },

  // Maharashtra & Mumbai Region
  { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', state: 'Maharashtra', platforms: 18 },
  { code: 'MMCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', platforms: 10 },
  { code: 'BDTS', name: 'Bandra Terminus', city: 'Mumbai', state: 'Maharashtra', platforms: 7 },
  { code: 'LTT', name: 'Lokmanya Tilak Terminus', city: 'Mumbai', state: 'Maharashtra', platforms: 5 },
  { code: 'DR', name: 'Dadar Central / Western', city: 'Mumbai', state: 'Maharashtra', platforms: 8 },
  { code: 'TNA', name: 'Thane', city: 'Thane', state: 'Maharashtra', platforms: 10 },
  { code: 'KYN', name: 'Kalyan Junction', city: 'Kalyan', state: 'Maharashtra', platforms: 8 },
  { code: 'PNVL', name: 'Panvel Junction', city: 'Navi Mumbai', state: 'Maharashtra', platforms: 7 },
  { code: 'BVI', name: 'Borivali', city: 'Mumbai', state: 'Maharashtra', platforms: 10 },
  { code: 'BSR', name: 'Vasai Road', city: 'Vasai', state: 'Maharashtra', platforms: 7 },
  { code: 'PUNE', name: 'Pune Junction', city: 'Pune', state: 'Maharashtra', platforms: 6 },
  { code: 'SVJR', name: 'Shivajinagar', city: 'Pune', state: 'Maharashtra', platforms: 2 },
  { code: 'HDP', name: 'Hadapsar', city: 'Pune', state: 'Maharashtra', platforms: 3 },
  { code: 'NGP', name: 'Nagpur Junction', city: 'Nagpur', state: 'Maharashtra', platforms: 8 },
  { code: 'AJNI', name: 'Ajni', city: 'Nagpur', state: 'Maharashtra', platforms: 3 },
  { code: 'NSK', name: 'Nashik Road', city: 'Nashik', state: 'Maharashtra', platforms: 4 },
  { code: 'BSL', name: 'Bhusaval Junction', city: 'Bhusawal', state: 'Maharashtra', platforms: 8 },
  { code: 'SUR', name: 'Solapur Junction', city: 'Solapur', state: 'Maharashtra', platforms: 5 },
  { code: 'KOP', name: 'CSMT Kolhapur', city: 'Kolhapur', state: 'Maharashtra', platforms: 3 },
  { code: 'AWB', name: 'Chhatrapati Sambhajinagar (Aurangabad)', city: 'Chhatrapati Sambhajinagar', state: 'Maharashtra', platforms: 5 },
  { code: 'NED', name: 'Hazur Sahib Nanded', city: 'Nanded', state: 'Maharashtra', platforms: 4 },
  { code: 'AK', name: 'Akola Junction', city: 'Akola', state: 'Maharashtra', platforms: 6 },
  { code: 'AMI', name: 'Amravati', city: 'Amravati', state: 'Maharashtra', platforms: 3 },
  { code: 'BD', name: 'Badnera Junction', city: 'Amravati', state: 'Maharashtra', platforms: 4 },
  { code: 'WR', name: 'Wardha Junction', city: 'Wardha', state: 'Maharashtra', platforms: 4 },
  { code: 'CD', name: 'Chandrapur', city: 'Chandrapur', state: 'Maharashtra', platforms: 3 },
  { code: 'BPQ', name: 'Balharshah Junction', city: 'Balharshah', state: 'Maharashtra', platforms: 5 },
  { code: 'G', name: 'Gondia Junction', city: 'Gondia', state: 'Maharashtra', platforms: 6 },
  { code: 'MMR', name: 'Manmad Junction', city: 'Manmad', state: 'Maharashtra', platforms: 6 },
  { code: 'IGP', name: 'Igatpuri', city: 'Igatpuri', state: 'Maharashtra', platforms: 4 },
  { code: 'KJT', name: 'Karjat Junction', city: 'Karjat', state: 'Maharashtra', platforms: 3 },
  { code: 'LNL', name: 'Lonavala', city: 'Lonavala', state: 'Maharashtra', platforms: 3 },
  { code: 'MRJ', name: 'Miraj Junction', city: 'Miraj', state: 'Maharashtra', platforms: 6 },
  { code: 'STR', name: 'Satara', city: 'Satara', state: 'Maharashtra', platforms: 3 },
  { code: 'KRD', name: 'Karad', city: 'Karad', state: 'Maharashtra', platforms: 2 },
  { code: 'SLI', name: 'Sangli', city: 'Sangli', state: 'Maharashtra', platforms: 2 },
  { code: 'NDB', name: 'Nandurbar', city: 'Nandurbar', state: 'Maharashtra', platforms: 4 },
  { code: 'JL', name: 'Jalgaon Junction', city: 'Jalgaon', state: 'Maharashtra', platforms: 5 },
  { code: 'J', name: 'Jalna', city: 'Jalna', state: 'Maharashtra', platforms: 3 },
  { code: 'PBN', name: 'Parbhani Junction', city: 'Parbhani', state: 'Maharashtra', platforms: 4 },
  { code: 'PAU', name: 'Purna Junction', city: 'Purna', state: 'Maharashtra', platforms: 4 },
  { code: 'LUR', name: 'Latur', city: 'Latur', state: 'Maharashtra', platforms: 3 },
  { code: 'LTRR', name: 'Latur Road Junction', city: 'Latur', state: 'Maharashtra', platforms: 3 },
  { code: 'RN', name: 'Ratnagiri', city: 'Ratnagiri', state: 'Maharashtra', platforms: 3 },
  { code: 'SNDD', name: 'Sindhudurg', city: 'Sindhudurg', state: 'Maharashtra', platforms: 2 },
  { code: 'SWV', name: 'Sawantwadi Road', city: 'Sawantwadi', state: 'Maharashtra', platforms: 4 },
  { code: 'ROHA', name: 'Roha', city: 'Roha', state: 'Maharashtra', platforms: 3 },
  { code: 'CHI', name: 'Chiplun', city: 'Chiplun', state: 'Maharashtra', platforms: 3 },
  { code: 'KHED', name: 'Khed', city: 'Khed', state: 'Maharashtra', platforms: 2 },
  { code: 'DAUND', name: 'Daund Junction', city: 'Daund', state: 'Maharashtra', platforms: 6 },
  { code: 'KPG', name: 'Kopargaon (Shirdi)', city: 'Kopargaon', state: 'Maharashtra', platforms: 2 },
  { code: 'SNSI', name: 'Sainagar Shirdi Terminus', city: 'Shirdi', state: 'Maharashtra', platforms: 3 },

  // Uttar Pradesh
  { code: 'BSB', name: 'Varanasi Junction (Cantonment)', city: 'Varanasi', state: 'Uttar Pradesh', platforms: 9 },
  { code: 'BSBS', name: 'Banaras (Manduadih)', city: 'Varanasi', state: 'Uttar Pradesh', platforms: 8 },
  { code: 'DDU', name: 'Pt. Deen Dayal Upadhyaya Junction (Mughalsarai)', city: 'Chandauli / Varanasi', state: 'Uttar Pradesh', platforms: 8 },
  { code: 'CNB', name: 'Kanpur Central', city: 'Kanpur', state: 'Uttar Pradesh', platforms: 10 },
  { code: 'CPA', name: 'Kanpur Anwarganj', city: 'Kanpur', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'PRYJ', name: 'Prayagraj Junction (Allahabad)', city: 'Prayagraj', state: 'Uttar Pradesh', platforms: 10 },
  { code: 'PRRB', name: 'Prayagraj Rambag', city: 'Prayagraj', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'NYN', name: 'Naini Junction', city: 'Prayagraj', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'ACOI', name: 'Allahabad Chheoki Junction', city: 'Prayagraj', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'LKO', name: 'Lucknow Charbagh NR', city: 'Lucknow', state: 'Uttar Pradesh', platforms: 9 },
  { code: 'LJN', name: 'Lucknow Junction NER', city: 'Lucknow', state: 'Uttar Pradesh', platforms: 6 },
  { code: 'ASH', name: 'Aishbagh Junction', city: 'Lucknow', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'GKP', name: 'Gorakhpur Junction', city: 'Gorakhpur', state: 'Uttar Pradesh', platforms: 10 },
  { code: 'AGC', name: 'Agra Cantt', city: 'Agra', state: 'Uttar Pradesh', platforms: 6 },
  { code: 'AF', name: 'Agra Fort', city: 'Agra', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'MTJ', name: 'Mathura Junction', city: 'Mathura', state: 'Uttar Pradesh', platforms: 10 },
  { code: 'AY', name: 'Ayodhya Dham Junction', city: 'Ayodhya', state: 'Uttar Pradesh', platforms: 6 },
  { code: 'AYC', name: 'Ayodhya Cantt (Faizabad)', city: 'Ayodhya', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'BE', name: 'Bareilly Junction', city: 'Bareilly', state: 'Uttar Pradesh', platforms: 6 },
  { code: 'MB', name: 'Moradabad Junction', city: 'Moradabad', state: 'Uttar Pradesh', platforms: 7 },
  { code: 'ALJN', name: 'Aligarh Junction', city: 'Aligarh', state: 'Uttar Pradesh', platforms: 7 },
  { code: 'VGLJ', name: 'Virangana Lakshmibai Jhansi Junction', city: 'Jhansi', state: 'Uttar Pradesh', platforms: 8 },
  { code: 'MTC', name: 'Meerut City Junction', city: 'Meerut', state: 'Uttar Pradesh', platforms: 6 },
  { code: 'MUT', name: 'Meerut Cantt', city: 'Meerut', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'SRE', name: 'Saharanpur Junction', city: 'Saharanpur', state: 'Uttar Pradesh', platforms: 6 },
  { code: 'MOZ', name: 'Muzaffarnagar', city: 'Muzaffarnagar', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'HPU', name: 'Hapur Junction', city: 'Hapur', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'AMRO', name: 'Amroha', city: 'Amroha', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'CH', name: 'Chandausi Junction', city: 'Chandausi', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'SPN', name: 'Shahjahanpur', city: 'Shahjahanpur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'HRI', name: 'Hardoi', city: 'Hardoi', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'ON', name: 'Unnao Junction', city: 'Unnao', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'ETW', name: 'Etawah Junction', city: 'Etawah', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'TDL', name: 'Tundla Junction', city: 'Tundla', state: 'Uttar Pradesh', platforms: 7 },
  { code: 'FZD', name: 'Firozabad', city: 'Firozabad', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'SKB', name: 'Shikohabad Junction', city: 'Shikohabad', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'MNQ', name: 'Mainpuri Junction', city: 'Mainpuri', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'FBD', name: 'Farrukhabad Junction', city: 'Farrukhabad', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'KJN', name: 'Kannauj', city: 'Kannauj', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'FTP', name: 'Fatehpur', city: 'Fatehpur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'MZP', name: 'Mirzapur', city: 'Mirzapur', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'CAR', name: 'Chunar Junction', city: 'Chunar', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'BUI', name: 'Ballia', city: 'Ballia', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'MAU', name: 'Mau Junction', city: 'Mau', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'AMH', name: 'Azamgarh', city: 'Azamgarh', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'SHG', name: 'Shahganj Junction', city: 'Shahganj', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'JNU', name: 'Jaunpur Junction', city: 'Jaunpur', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'JOP', name: 'Jaunpur City', city: 'Jaunpur', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'SLN', name: 'Sultanpur Junction', city: 'Sultanpur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'RBL', name: 'Rae Bareli Junction', city: 'Rae Bareli', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'PBH', name: 'Maa Barahi Devi Dham Pratapgarh Junction', city: 'Pratapgarh', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'AME', name: 'Amethi', city: 'Amethi', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'GD', name: 'Gonda Junction', city: 'Gonda', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'BST', name: 'Basti', city: 'Basti', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'KLD', name: 'Khalilabad', city: 'Khalilabad', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'DEOS', name: 'Deoria Sadar', city: 'Deoria', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'BTT', name: 'Bhatni Junction', city: 'Bhatni', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'SV', name: 'Siwan Junction', city: 'Siwan', state: 'Bihar / UP border', platforms: 4 },
  { code: 'STP', name: 'Sitapur Junction', city: 'Sitapur', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'LMP', name: 'Lakhimpur', city: 'Lakhimpur', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'BLP', name: 'Balrampur', city: 'Balrampur', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'BRK', name: 'Bahraich', city: 'Bahraich', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'BBK', name: 'Barabanki Junction', city: 'Barabanki', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'BNDA', name: 'Banda', city: 'Banda', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'CKTD', name: 'Chitrakootdham Karwi', city: 'Chitrakoot', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'MKP', name: 'Manikpur Junction', city: 'Manikpur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'ORAI', name: 'Orai', city: 'Orai', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'LIT', name: 'Lalitpur Junction', city: 'Lalitpur', state: 'Uttar Pradesh', platforms: 3 },

  // Bihar
  { code: 'PNBE', name: 'Patna Junction', city: 'Patna', state: 'Bihar', platforms: 10 },
  { code: 'RJPB', name: 'Rajendra Nagar Terminal', city: 'Patna', state: 'Bihar', platforms: 5 },
  { code: 'DNR', name: 'Danapur', city: 'Patna', state: 'Bihar', platforms: 5 },
  { code: 'PPTA', name: 'Patliputra Junction', city: 'Patna', state: 'Bihar', platforms: 5 },
  { code: 'GAYA', name: 'Gaya Junction', city: 'Gaya', state: 'Bihar', platforms: 9 },
  { code: 'MFP', name: 'Muzaffarpur Junction', city: 'Muzaffarpur', state: 'Bihar', platforms: 8 },
  { code: 'DBG', name: 'Darbhanga Junction', city: 'Darbhanga', state: 'Bihar', platforms: 5 },
  { code: 'BJU', name: 'Barauni Junction', city: 'Barauni / Begusarai', state: 'Bihar', platforms: 9 },
  { code: 'BGS', name: 'Begusarai', city: 'Begusarai', state: 'Bihar', platforms: 3 },
  { code: 'SPJ', name: 'Samastipur Junction', city: 'Samastipur', state: 'Bihar', platforms: 7 },
  { code: 'SHC', name: 'Saharsa Junction', city: 'Saharsa', state: 'Bihar', platforms: 5 },
  { code: 'KIR', name: 'Katihar Junction', city: 'Katihar', state: 'Bihar', platforms: 8 },
  { code: 'BGP', name: 'Bhagalpur Junction', city: 'Bhagalpur', state: 'Bihar', platforms: 6 },
  { code: 'JMP', name: 'Jamalpur Junction', city: 'Jamalpur / Munger', state: 'Bihar', platforms: 4 },
  { code: 'MKA', name: 'Mokama Junction', city: 'Mokama', state: 'Bihar', platforms: 4 },
  { code: 'KIUL', name: 'Kiul Junction', city: 'Kiul / Lakhisarai', state: 'Bihar', platforms: 5 },
  { code: 'ARA', name: 'Ara Junction', city: 'Arrah', state: 'Bihar', platforms: 4 },
  { code: 'BXR', name: 'Buxar', city: 'Buxar', state: 'Bihar', platforms: 3 },
  { code: 'DUMK', name: 'Dumraon', city: 'Dumraon', state: 'Bihar', platforms: 2 },
  { code: 'CPR', name: 'Chhapra Junction', city: 'Chhapra', state: 'Bihar', platforms: 5 },
  { code: 'HJP', name: 'Hajipur Junction', city: 'Hajipur', state: 'Bihar', platforms: 5 },
  { code: 'SEE', name: 'Sonpur Junction', city: 'Sonpur', state: 'Bihar', platforms: 4 },
  { code: 'SV', name: 'Siwan Junction', city: 'Siwan', state: 'Bihar', platforms: 4 },
  { code: 'THE', name: 'Thawe Junction', city: 'Gopalganj', state: 'Bihar', platforms: 3 },
  { code: 'NKE', name: 'Narkatiaganj Junction', city: 'Narkatiaganj', state: 'Bihar', platforms: 4 },
  { code: 'BMKI', name: 'Bapudham Motihari', city: 'Motihari', state: 'Bihar', platforms: 3 },
  { code: 'SGL', name: 'Sagauli Junction', city: 'Sagauli', state: 'Bihar', platforms: 3 },
  { code: 'BTH', name: 'Bettiah', city: 'Bettiah', state: 'Bihar', platforms: 3 },
  { code: 'RXL', name: 'Raxaul Junction (Nepal Border)', city: 'Raxaul', state: 'Bihar', platforms: 5 },
  { code: 'JYG', name: 'Jaynagar (Nepal Link)', city: 'Jaynagar', state: 'Bihar', platforms: 5 },
  { code: 'MBI', name: 'Madhubani', city: 'Madhubani', state: 'Bihar', platforms: 3 },
  { code: 'SKI', name: 'Sakri Junction', city: 'Sakri', state: 'Bihar', platforms: 3 },
  { code: 'JHA', name: 'Jhajha', city: 'Jhajha / Jamui', state: 'Bihar', platforms: 5 },
  { code: 'JMU', name: 'Jamui', city: 'Jamui', state: 'Bihar', platforms: 2 },
  { code: 'NWD', name: 'Nawada', city: 'Nawada', state: 'Bihar', platforms: 3 },
  { code: 'RGD', name: 'Rajgir', city: 'Rajgir / Nalanda', state: 'Bihar', platforms: 4 },
  { code: 'BEHS', name: 'Bihar Sharif Junction', city: 'Bihar Sharif', state: 'Bihar', platforms: 3 },
  { code: 'FUT', name: 'Fatuha Junction', city: 'Fatuha', state: 'Bihar', platforms: 7 },
  { code: 'BKP', name: 'Bakhtiyarpur Junction', city: 'Bakhtiyarpur', state: 'Bihar', platforms: 5 },
  { code: 'BARH', name: 'Barh', city: 'Barh', state: 'Bihar', platforms: 3 },
  { code: 'HTZ', name: 'Hathidah Junction', city: 'Hathidah', state: 'Bihar', platforms: 3 },
  { code: 'KGG', name: 'Khagaria Junction', city: 'Khagaria', state: 'Bihar', platforms: 3 },
  { code: 'MNE', name: 'Mansi Junction', city: 'Mansi', state: 'Bihar', platforms: 4 },
  { code: 'NNA', name: 'Naugachia', city: 'Naugachia', state: 'Bihar', platforms: 2 },
  { code: 'SGG', name: 'Sultanganj', city: 'Sultanganj', state: 'Bihar', platforms: 3 },
  { code: 'KJH', name: 'Kahalgaon', city: 'Kahalgaon', state: 'Bihar', platforms: 3 },
  { code: 'SBG', name: 'Sahibganj', city: 'Sahibganj', state: 'Jharkhand / Bihar Border', platforms: 3 },
  { code: 'PRNA', name: 'Purnea Junction', city: 'Purnea', state: 'Bihar', platforms: 3 },
  { code: 'KNE', name: 'Kishanganj', city: 'Kishanganj', state: 'Bihar', platforms: 3 },
  { code: 'ARQ', name: 'Arariya Court', city: 'Araria', state: 'Bihar', platforms: 2 },
  { code: 'FBG', name: 'Forbesganj Junction', city: 'Forbesganj', state: 'Bihar', platforms: 3 },
  { code: 'JBN', name: 'Jogbani (Nepal Border)', city: 'Jogbani', state: 'Bihar', platforms: 3 },
  { code: 'SMI', name: 'Sitamarhi Junction', city: 'Sitamarhi', state: 'Bihar', platforms: 5 },
  { code: 'RUA', name: 'Runni Saidpur', city: 'Sitamarhi', state: 'Bihar', platforms: 2 },
  { code: 'SHE', name: 'Sheohar', city: 'Sheohar', state: 'Bihar', platforms: 2 },
  { code: 'JHD', name: 'Jehanabad', city: 'Jehanabad', state: 'Bihar', platforms: 3 },
  { code: 'DOS', name: 'Dehri On Sone', city: 'Dehri', state: 'Bihar', platforms: 6 },
  { code: 'SSM', name: 'Sasaram Junction', city: 'Sasaram', state: 'Bihar', platforms: 7 },
  { code: 'BBU', name: 'Bhabua Road', city: 'Bhabua / Kaimur', state: 'Bihar', platforms: 3 },

  // West Bengal
  { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata', state: 'West Bengal', platforms: 23 },
  { code: 'SDAH', name: 'Sealdah', city: 'Kolkata', state: 'West Bengal', platforms: 21 },
  { code: 'KOAA', name: 'Kolkata Terminal (Chitpur)', city: 'Kolkata', state: 'West Bengal', platforms: 5 },
  { code: 'SHM', name: 'Shalimar Terminus', city: 'Howrah / Kolkata', state: 'West Bengal', platforms: 5 },
  { code: 'SRC', name: 'Santragachi Junction', city: 'Howrah / Kolkata', state: 'West Bengal', platforms: 6 },
  { code: 'KGP', name: 'Kharagpur Junction', city: 'Kharagpur', state: 'West Bengal', platforms: 12 },
  { code: 'ASN', name: 'Asansol Junction', city: 'Asansol', state: 'West Bengal', platforms: 7 },
  { code: 'DGR', name: 'Durgapur', city: 'Durgapur', state: 'West Bengal', platforms: 5 },
  { code: 'BWN', name: 'Barddhaman Junction', city: 'Bardhaman', state: 'West Bengal', platforms: 8 },
  { code: 'BDC', name: 'Bandel Junction', city: 'Bandel / Hooghly', state: 'West Bengal', platforms: 7 },
  { code: 'NH', name: 'Naihati Junction', city: 'Naihati', state: 'West Bengal', platforms: 6 },
  { code: 'MLDT', name: 'Malda Town', city: 'Malda', state: 'West Bengal', platforms: 7 },
  { code: 'NJP', name: 'New Jalpaiguri Junction (Gateway to Sikkim & NE)', city: 'Siliguri', state: 'West Bengal', platforms: 5 },
  { code: 'SGUJ', name: 'Siliguri Junction', city: 'Siliguri', state: 'West Bengal', platforms: 4 },
  { code: 'APDJ', name: 'Alipurduar Junction', city: 'Alipurduar', state: 'West Bengal', platforms: 3 },
  { code: 'NOQ', name: 'New Alipurduar', city: 'Alipurduar', state: 'West Bengal', platforms: 3 },
  { code: 'NCB', name: 'New Cooch Behar', city: 'Cooch Behar', state: 'West Bengal', platforms: 5 },
  { code: 'BOE', name: 'Barsoi Junction', city: 'Barsoi', state: 'West Bengal', platforms: 3 },
  { code: 'NFK', name: 'New Farakka Junction', city: 'Farakka', state: 'West Bengal', platforms: 3 },
  { code: 'RPH', name: 'Rampurhat Junction', city: 'Rampurhat', state: 'West Bengal', platforms: 3 },
  { code: 'BHP', name: 'Bolpur Shantiniketan', city: 'Bolpur', state: 'West Bengal', platforms: 3 },
  { code: 'SURI', name: 'Siuri', city: 'Suri / Birbhum', state: 'West Bengal', platforms: 3 },
  { code: 'MDN', name: 'Midnapore', city: 'Midnapore', state: 'West Bengal', platforms: 3 },
  { code: 'HLZ', name: 'Haldia', city: 'Haldia', state: 'West Bengal', platforms: 4 },
  { code: 'DGHA', name: 'Digha', city: 'Digha', state: 'West Bengal', platforms: 3 },
  { code: 'AZ', name: 'Azimganj Junction', city: 'Azimganj / Murshidabad', state: 'West Bengal', platforms: 4 },
  { code: 'BPC', name: 'Berhampore Court', city: 'Baharampur', state: 'West Bengal', platforms: 3 },
  { code: 'KNJ', name: 'Krishnanagar City Junction', city: 'Krishnanagar', state: 'West Bengal', platforms: 4 },
  { code: 'RHA', name: 'Ranaghat Junction', city: 'Ranaghat', state: 'West Bengal', platforms: 7 },
  { code: 'BGA', name: 'Bagnan', city: 'Howrah', state: 'West Bengal', platforms: 4 },
  { code: 'PKU', name: 'Panskura Junction', city: 'Panskura', state: 'West Bengal', platforms: 5 },
  { code: 'MCA', name: 'Mecheda', city: 'Mecheda', state: 'West Bengal', platforms: 6 },
  { code: 'ADRA', name: 'Adra Junction', city: 'Adra / Purulia', state: 'West Bengal', platforms: 4 },
  { code: 'PRR', name: 'Purulia Junction', city: 'Purulia', state: 'West Bengal', platforms: 4 },
  { code: 'BQA', name: 'Bankura Junction', city: 'Bankura', state: 'West Bengal', platforms: 3 },
  { code: 'VSU', name: 'Bishnupur', city: 'Bishnupur', state: 'West Bengal', platforms: 3 },

  // Karnataka & South-Western
  { code: 'SBC', name: 'KSR Bengaluru City Junction (Majestic)', city: 'Bengaluru', state: 'Karnataka', platforms: 10 },
  { code: 'YPR', name: 'Yesvantpur Junction', city: 'Bengaluru', state: 'Karnataka', platforms: 6 },
  { code: 'SMVB', name: 'Sir M. Visvesvaraya Terminal Bengaluru (Byappanahalli)', city: 'Bengaluru', state: 'Karnataka', platforms: 7 },
  { code: 'BNC', name: 'Bengaluru Cantt', city: 'Bengaluru', state: 'Karnataka', platforms: 3 },
  { code: 'BAND', name: 'Banaswadi', city: 'Bengaluru', state: 'Karnataka', platforms: 3 },
  { code: 'KJM', name: 'Krishnarajapuram', city: 'Bengaluru', state: 'Karnataka', platforms: 4 },
  { code: 'WFD', name: 'Whitefield', city: 'Bengaluru', state: 'Karnataka', platforms: 4 },
  { code: 'MYS', name: 'Mysuru Junction', city: 'Mysuru', state: 'Karnataka', platforms: 6 },
  { code: 'UBL', name: 'SSS Hubballi Junction (World Longest Platform)', city: 'Hubballi / Dharwad', state: 'Karnataka', platforms: 8 },
  { code: 'DWR', name: 'Dharwad', city: 'Dharwad', state: 'Karnataka', platforms: 3 },
  { code: 'BGM', name: 'Belagavi (Belgaum)', city: 'Belagavi', state: 'Karnataka', platforms: 4 },
  { code: 'MAQ', name: 'Mangaluru Central', city: 'Mangaluru', state: 'Karnataka', platforms: 5 },
  { code: 'MAJN', name: 'Mangaluru Junction', city: 'Mangaluru', state: 'Karnataka', platforms: 3 },
  { code: 'UD', name: 'Udupi', city: 'Udupi', state: 'Karnataka', platforms: 2 },
  { code: 'KUDA', name: 'Kundapura', city: 'Kundapura', state: 'Karnataka', platforms: 2 },
  { code: 'BYNR', name: 'Byndoor Mookambika Road', city: 'Byndoor', state: 'Karnataka', platforms: 2 },
  { code: 'KT', name: 'Kumta', city: 'Kumta', state: 'Karnataka', platforms: 2 },
  { code: 'KAWR', name: 'Karwar', city: 'Karwar', state: 'Karnataka', platforms: 2 },
  { code: 'GR', name: 'Kalaburagi Junction (Gulbarga)', city: 'Kalaburagi', state: 'Karnataka', platforms: 4 },
  { code: 'WADI', name: 'Wadi Junction', city: 'Wadi', state: 'Karnataka', platforms: 4 },
  { code: 'RC', name: 'Raichur Junction', city: 'Raichur', state: 'Karnataka', platforms: 3 },
  { code: 'BAY', name: 'Ballari Junction (Bellary)', city: 'Ballari', state: 'Karnataka', platforms: 4 },
  { code: 'HPT', name: 'Hosapete Junction (Hampi Gateway)', city: 'Hosapete', state: 'Karnataka', platforms: 3 },
  { code: 'DVG', name: 'Davangere', city: 'Davangere', state: 'Karnataka', platforms: 3 },
  { code: 'HRR', name: 'Harihar', city: 'Harihar', state: 'Karnataka', platforms: 3 },
  { code: 'RRB', name: 'Birur Junction', city: 'Birur', state: 'Karnataka', platforms: 3 },
  { code: 'ASK', name: 'Arsikere Junction', city: 'Arsikere', state: 'Karnataka', platforms: 3 },
  { code: 'HAS', name: 'Hassan Junction', city: 'Hassan', state: 'Karnataka', platforms: 3 },
  { code: 'SKLR', name: 'Sakleshpur', city: 'Sakleshpur', state: 'Karnataka', platforms: 3 },
  { code: 'TK', name: 'Tumakuru (Tumkur)', city: 'Tumakuru', state: 'Karnataka', platforms: 3 },
  { code: 'BWT', name: 'Bangarapet Junction', city: 'Bangarapet / KGF', state: 'Karnataka', platforms: 6 },
  { code: 'BGK', name: 'Bagalkot Junction', city: 'Bagalkot', state: 'Karnataka', platforms: 3 },
  { code: 'BJP', name: 'Vijayapura (Bijapur)', city: 'Vijayapura', state: 'Karnataka', platforms: 3 },
  { code: 'GDG', name: 'Gadag Junction', city: 'Gadag', state: 'Karnataka', platforms: 3 },
  { code: 'KBL', name: 'Koppal', city: 'Koppal', state: 'Karnataka', platforms: 2 },

  // Tamil Nadu
  { code: 'MAS', name: 'MGR Chennai Central', city: 'Chennai', state: 'Tamil Nadu', platforms: 12 },
  { code: 'MS', name: 'Chennai Egmore', city: 'Chennai', state: 'Tamil Nadu', platforms: 11 },
  { code: 'TBM', name: 'Tambaram', city: 'Chennai', state: 'Tamil Nadu', platforms: 8 },
  { code: 'PER', name: 'Perambur', city: 'Chennai', state: 'Tamil Nadu', platforms: 4 },
  { code: 'CBE', name: 'Coimbatore Junction', city: 'Coimbatore', state: 'Tamil Nadu', platforms: 6 },
  { code: 'CBF', name: 'Coimbatore North', city: 'Coimbatore', state: 'Tamil Nadu', platforms: 2 },
  { code: 'MDU', name: 'Madurai Junction', city: 'Madurai', state: 'Tamil Nadu', platforms: 8 },
  { code: 'TPJ', name: 'Tiruchchirappalli Junction (Trichy)', city: 'Tiruchirappalli', state: 'Tamil Nadu', platforms: 8 },
  { code: 'SA', name: 'Salem Junction', city: 'Salem', state: 'Tamil Nadu', platforms: 6 },
  { code: 'ED', name: 'Erode Junction', city: 'Erode', state: 'Tamil Nadu', platforms: 5 },
  { code: 'TUP', name: 'Tiruppur', city: 'Tiruppur', state: 'Tamil Nadu', platforms: 2 },
  { code: 'TEN', name: 'Tirunelveli Junction', city: 'Tirunelveli', state: 'Tamil Nadu', platforms: 6 },
  { code: 'NCJ', name: 'Nagercoil Junction', city: 'Nagercoil', state: 'Tamil Nadu', platforms: 4 },
  { code: 'CAPE', name: 'Kanniyakumari (Southernmost tip)', city: 'Kanyakumari', state: 'Tamil Nadu', platforms: 4 },
  { code: 'DG', name: 'Dindigul Junction', city: 'Dindigul', state: 'Tamil Nadu', platforms: 5 },
  { code: 'KRR', name: 'Karur Junction', city: 'Karur', state: 'Tamil Nadu', platforms: 5 },
  { code: 'TN', name: 'Tuticorin (Thoothukudi)', city: 'Thoothukudi', state: 'Tamil Nadu', platforms: 3 },
  { code: 'RMM', name: 'Rameswaram (Pamban Bridge)', city: 'Rameswaram', state: 'Tamil Nadu', platforms: 4 },
  { code: 'MMM', name: 'Mandapam', city: 'Mandapam', state: 'Tamil Nadu', platforms: 3 },
  { code: 'MNM', name: 'Manamadurai Junction', city: 'Manamadurai', state: 'Tamil Nadu', platforms: 5 },
  { code: 'VPT', name: 'Virudhunagar Junction', city: 'Virudhunagar', state: 'Tamil Nadu', platforms: 3 },
  { code: 'CVP', name: 'Kovilpatti', city: 'Kovilpatti', state: 'Tamil Nadu', platforms: 2 },
  { code: 'KPD', name: 'Katpadi Junction (Vellore)', city: 'Vellore', state: 'Tamil Nadu', platforms: 5 },
  { code: 'AJJ', name: 'Arakkonam Junction', city: 'Arakkonam', state: 'Tamil Nadu', platforms: 6 },
  { code: 'CGL', name: 'Chengalpattu Junction', city: 'Chengalpattu', state: 'Tamil Nadu', platforms: 7 },
  { code: 'VM', name: 'Villupuram Junction', city: 'Villupuram', state: 'Tamil Nadu', platforms: 6 },
  { code: 'CUD', name: 'Tiruppadripulyur (Cuddalore)', city: 'Cuddalore', state: 'Tamil Nadu', platforms: 2 },
  { code: 'CDM', name: 'Chidambaram', city: 'Chidambaram', state: 'Tamil Nadu', platforms: 2 },
  { code: 'MV', name: 'Mayiladuturai Junction', city: 'Mayiladuthurai', state: 'Tamil Nadu', platforms: 5 },
  { code: 'KMU', name: 'Kumbakonam', city: 'Kumbakonam', state: 'Tamil Nadu', platforms: 3 },
  { code: 'TJ', name: 'Thanjavur Junction', city: 'Thanjavur', state: 'Tamil Nadu', platforms: 5 },
  { code: 'KIK', name: 'Karaikal', city: 'Karaikal', state: 'Puducherry / TN', platforms: 2 },
  { code: 'NGT', name: 'Nagapattinam Junction', city: 'Nagapattinam', state: 'Tamil Nadu', platforms: 3 },
  { code: 'VLNK', name: 'Velankanni', city: 'Velankanni', state: 'Tamil Nadu', platforms: 3 },
  { code: 'VRI', name: 'Vriddhachalam Junction', city: 'Vriddhachalam', state: 'Tamil Nadu', platforms: 3 },
  { code: 'TNM', name: 'Tiruvannamalai', city: 'Tiruvannamalai', state: 'Tamil Nadu', platforms: 3 },
  { code: 'JTJ', name: 'Jolarpettai Junction', city: 'Jolarpettai', state: 'Tamil Nadu', platforms: 5 },
  { code: 'VN', name: 'Vaniyambadi', city: 'Vaniyambadi', state: 'Tamil Nadu', platforms: 2 },
  { code: 'AB', name: 'Ambur', city: 'Ambur', state: 'Tamil Nadu', platforms: 2 },
  { code: 'TPT', name: 'Tirupattur', city: 'Tirupattur', state: 'Tamil Nadu', platforms: 2 },
  { code: 'DPJ', name: 'Dharmapuri', city: 'Dharmapuri', state: 'Tamil Nadu', platforms: 2 },
  { code: 'HSRA', name: 'Hosur', city: 'Hosur', state: 'Tamil Nadu', platforms: 3 },
  { code: 'UAM', name: 'Udagamandalam (Ooty Heritage)', city: 'Ooty', state: 'Tamil Nadu', platforms: 2 },
  { code: 'MTP', name: 'Mettupalayam (Nilgiri Mountain Rail)', city: 'Mettupalayam', state: 'Tamil Nadu', platforms: 2 },
  { code: 'POY', name: 'Pollachi Junction', city: 'Pollachi', state: 'Tamil Nadu', platforms: 3 },
  { code: 'PLNI', name: 'Palani', city: 'Palani', state: 'Tamil Nadu', platforms: 3 },
  { code: 'SVKS', name: 'Sivakasi', city: 'Sivakasi', state: 'Tamil Nadu', platforms: 2 },
  { code: 'RJPM', name: 'Rajapalayam', city: 'Rajapalayam', state: 'Tamil Nadu', platforms: 2 },
  { code: 'SNKL', name: 'Sankarankovil', city: 'Sankarankovil', state: 'Tamil Nadu', platforms: 2 },
  { code: 'TSI', name: 'Tenkasi Junction', city: 'Tenkasi', state: 'Tamil Nadu', platforms: 4 },
  { code: 'SCT', name: 'Sengottai', city: 'Sengottai', state: 'Tamil Nadu', platforms: 4 },

  // Kerala
  { code: 'TVC', name: 'Thiruvananthapuram Central (Trivandrum)', city: 'Thiruvananthapuram', state: 'Kerala', platforms: 5 },
  { code: 'KCVL', name: 'Kochuveli Terminus', city: 'Thiruvananthapuram', state: 'Kerala', platforms: 6 },
  { code: 'ERS', name: 'Ernakulam Junction (South)', city: 'Kochi', state: 'Kerala', platforms: 6 },
  { code: 'ERN', name: 'Ernakulam Town (North)', city: 'Kochi', state: 'Kerala', platforms: 3 },
  { code: 'AWY', name: 'Aluva (Kochi Airport Link)', city: 'Kochi', state: 'Kerala', platforms: 3 },
  { code: 'TCR', name: 'Thrissur', city: 'Thrissur', state: 'Kerala', platforms: 4 },
  { code: 'CLT', name: 'Kozhikode (Calicut)', city: 'Kozhikode', state: 'Kerala', platforms: 4 },
  { code: 'CAN', name: 'Kannur', city: 'Kannur', state: 'Kerala', platforms: 4 },
  { code: 'SRR', name: 'Shoranur Junction', city: 'Shoranur', state: 'Kerala', platforms: 7 },
  { code: 'PGT', name: 'Palakkad Junction (Palghat)', city: 'Palakkad', state: 'Kerala', platforms: 5 },
  { code: 'ALLP', name: 'Alappuzha (Alleppey Backwaters)', city: 'Alappuzha', state: 'Kerala', platforms: 3 },
  { code: 'KTYM', name: 'Kottayam', city: 'Kottayam', state: 'Kerala', platforms: 3 },
  { code: 'QLN', name: 'Kollam Junction (Quilon)', city: 'Kollam', state: 'Kerala', platforms: 6 },
  { code: 'KGQ', name: 'Kasaragod', city: 'Kasaragod', state: 'Kerala', platforms: 3 },
  { code: 'BDJ', name: 'Vadakara', city: 'Vadakara', state: 'Kerala', platforms: 2 },
  { code: 'TLY', name: 'Thalassery', city: 'Thalassery', state: 'Kerala', platforms: 2 },
  { code: 'PAY', name: 'Payyanur', city: 'Payyanur', state: 'Kerala', platforms: 2 },
  { code: 'KZE', name: 'Kanhangad', city: 'Kanhangad', state: 'Kerala', platforms: 2 },
  { code: 'TIR', name: 'Tirur', city: 'Tirur', state: 'Kerala', platforms: 3 },
  { code: 'KTU', name: 'Kuttippuram', city: 'Kuttippuram', state: 'Kerala', platforms: 2 },
  { code: 'OTP', name: 'Ottappalam', city: 'Ottappalam', state: 'Kerala', platforms: 2 },
  { code: 'WKI', name: 'Wadakanchery', city: 'Wadakanchery', state: 'Kerala', platforms: 2 },
  { code: 'IJK', name: 'Irinjalakuda', city: 'Irinjalakuda', state: 'Kerala', platforms: 2 },
  { code: 'CKI', name: 'Chalakudi', city: 'Chalakudy', state: 'Kerala', platforms: 3 },
  { code: 'AFK', name: 'Angamaly for Kalady', city: 'Angamaly', state: 'Kerala', platforms: 3 },
  { code: 'TRTR', name: 'Thrippunithura', city: 'Kochi', state: 'Kerala', platforms: 2 },
  { code: 'PVRD', name: 'Piravom Road', city: 'Piravom', state: 'Kerala', platforms: 2 },
  { code: 'CGY', name: 'Changanassery', city: 'Changanassery', state: 'Kerala', platforms: 2 },
  { code: 'TRVL', name: 'Tiruvalla', city: 'Tiruvalla', state: 'Kerala', platforms: 3 },
  { code: 'CNGR', name: 'Chengannur (Sabarimala Gateway)', city: 'Chengannur', state: 'Kerala', platforms: 3 },
  { code: 'MVLK', name: 'Mavelikara', city: 'Mavelikkara', state: 'Kerala', platforms: 2 },
  { code: 'KYJ', name: 'Kayamkulam Junction', city: 'Kayamkulam', state: 'Kerala', platforms: 5 },
  { code: 'HAD', name: 'Harippad', city: 'Haripad', state: 'Kerala', platforms: 2 },
  { code: 'AMPA', name: 'Ambalappuzha', city: 'Ambalapuzha', state: 'Kerala', platforms: 2 },
  { code: 'SRTL', name: 'Cherthala', city: 'Cherthala', state: 'Kerala', platforms: 2 },
  { code: 'KPY', name: 'Karunagappally', city: 'Karunagappalli', state: 'Kerala', platforms: 2 },
  { code: 'STKT', name: 'Sasthankotta', city: 'Sasthamkotta', state: 'Kerala', platforms: 2 },
  { code: 'VAK', name: 'Varkala Sivagiri (Cliff Beach)', city: 'Varkala', state: 'Kerala', platforms: 3 },
  { code: 'KZK', name: 'Kazhakuttam (Technopark)', city: 'Thiruvananthapuram', state: 'Kerala', platforms: 3 },
  { code: 'PUU', name: 'Punalur', city: 'Punalur', state: 'Kerala', platforms: 3 },
  { code: 'GUV', name: 'Guruvayur Temple Terminus', city: 'Guruvayur', state: 'Kerala', platforms: 3 },
  { code: 'NIL', name: 'Nilambur Road', city: 'Nilambur', state: 'Kerala', platforms: 2 },

  // Andhra Pradesh
  { code: 'BZA', name: 'Vijayawada Junction', city: 'Vijayawada', state: 'Andhra Pradesh', platforms: 10 },
  { code: 'VSKP', name: 'Visakhapatnam Junction (Vizag)', city: 'Visakhapatnam', state: 'Andhra Pradesh', platforms: 8 },
  { code: 'DVD', name: 'Duvvada', city: 'Visakhapatnam', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'TPTY', name: 'Tirupati (Lord Venkateswara Temple)', city: 'Tirupati', state: 'Andhra Pradesh', platforms: 6 },
  { code: 'RU', name: 'Renigunta Junction', city: 'Tirupati', state: 'Andhra Pradesh', platforms: 5 },
  { code: 'GNT', name: 'Guntur Junction', city: 'Guntur', state: 'Andhra Pradesh', platforms: 7 },
  { code: 'RJY', name: 'Rajahmundry', city: 'Rajahmundry', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'SLO', name: 'Samalkot Junction', city: 'Samalkot / Kakinada', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'CCT', name: 'Kakinada Town', city: 'Kakinada', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'COA', name: 'Kakinada Port', city: 'Kakinada', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'EE', name: 'Eluru', city: 'Eluru', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'TDD', name: 'Tadepalligudem', city: 'Tadepalligudem', state: 'Andhra Pradesh', platforms: 2 },
  { code: 'NDD', name: 'Nidadavolu Junction', city: 'Nidadavole', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'TEL', name: 'Tenali Junction', city: 'Tenali', state: 'Andhra Pradesh', platforms: 5 },
  { code: 'BPP', name: 'Bapatla', city: 'Bapatla', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'CLX', name: 'Chirala', city: 'Chirala', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'OGL', name: 'Ongole', city: 'Ongole', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'NLR', name: 'Nellore', city: 'Nellore', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'GDR', name: 'Gudur Junction', city: 'Gudur', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'KNL', name: 'Kurnool City', city: 'Kurnool', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'DHNE', name: 'Dhone Junction', city: 'Dhone', state: 'Andhra Pradesh', platforms: 5 },
  { code: 'GTL', name: 'Guntakal Junction', city: 'Guntakal', state: 'Andhra Pradesh', platforms: 7 },
  { code: 'ATP', name: 'Anantapur', city: 'Anantapur', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'DMM', name: 'Dharmavaram Junction', city: 'Dharmavaram', state: 'Andhra Pradesh', platforms: 5 },
  { code: 'SSPN', name: 'Sri Sathya Sai Prashanthi Nilayam (Puttaparthi)', city: 'Puttaparthi', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'HX', name: 'Kadapa Junction (Cuddapah)', city: 'Kadapa', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'YA', name: 'Yerraguntla Junction', city: 'Yerraguntla', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'TU', name: 'Tadipatri', city: 'Tadipatri', state: 'Andhra Pradesh', platforms: 2 },
  { code: 'VZM', name: 'Vizianagaram Junction', city: 'Vizianagaram', state: 'Andhra Pradesh', platforms: 5 },
  { code: 'CHE', name: 'Srikakulam Road', city: 'Srikakulam', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'PSA', name: 'Palasa', city: 'Palasa', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'BVRT', name: 'Bhimavaram Town', city: 'Bhimavaram', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'NS', name: 'Narasapur', city: 'Narasapur', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'GDV', name: 'Gudivada Junction', city: 'Gudivada', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'MTM', name: 'Machilipatnam', city: 'Machilipatnam', state: 'Andhra Pradesh', platforms: 3 },

  // Telangana
  { code: 'HYB', name: 'Hyderabad Deccan Nampally', city: 'Hyderabad', state: 'Telangana', platforms: 6 },
  { code: 'SC', name: 'Secunderabad Junction', city: 'Hyderabad / Secunderabad', state: 'Telangana', platforms: 10 },
  { code: 'KCG', name: 'Kacheguda', city: 'Hyderabad', state: 'Telangana', platforms: 5 },
  { code: 'LPI', name: 'Lingampalli (HITEC City / IT Corridor)', city: 'Hyderabad', state: 'Telangana', platforms: 6 },
  { code: 'BMT', name: 'Begumpet', city: 'Hyderabad', state: 'Telangana', platforms: 2 },
  { code: 'KZJ', name: 'Kazipet Junction', city: 'Kazipet / Warangal', state: 'Telangana', platforms: 4 },
  { code: 'WL', name: 'Warangal', city: 'Warangal', state: 'Telangana', platforms: 3 },
  { code: 'MABD', name: 'Mahbubabad', city: 'Mahbubabad', state: 'Telangana', platforms: 2 },
  { code: 'KMT', name: 'Khammam', city: 'Khammam', state: 'Telangana', platforms: 3 },
  { code: 'BDCR', name: 'Bhadrachalam Road', city: 'Kothagudem', state: 'Telangana', platforms: 3 },
  { code: 'RDM', name: 'Ramagundam', city: 'Ramagundam', state: 'Telangana', platforms: 3 },
  { code: 'MCI', name: 'Manchiryal', city: 'Mancherial', state: 'Telangana', platforms: 3 },
  { code: 'BPA', name: 'Bellampalli', city: 'Bellampalli', state: 'Telangana', platforms: 2 },
  { code: 'SKZR', name: 'Sirpur Kaghaznagar', city: 'Kagaznagar', state: 'Telangana', platforms: 2 },
  { code: 'NZB', name: 'Nizamabad Junction', city: 'Nizamabad', state: 'Telangana', platforms: 3 },
  { code: 'KRMR', name: 'Karimnagar', city: 'Karimnagar', state: 'Telangana', platforms: 2 },
  { code: 'MBNR', name: 'Mahbubnagar', city: 'Mahbubnagar', state: 'Telangana', platforms: 3 },
  { code: 'VKB', name: 'Vikarabad Junction', city: 'Vikarabad', state: 'Telangana', platforms: 4 },
  { code: 'TDU', name: 'Tandur', city: 'Tandur', state: 'Telangana', platforms: 3 },
  { code: 'PDPL', name: 'Peddapalli Junction', city: 'Peddapalli', state: 'Telangana', platforms: 3 },

  // Gujarat
  { code: 'ADI', name: 'Ahmedabad Junction (Kalupur)', city: 'Ahmedabad', state: 'Gujarat', platforms: 12 },
  { code: 'SBT', name: 'Sabarmati Junction', city: 'Ahmedabad', state: 'Gujarat', platforms: 6 },
  { code: 'BRC', name: 'Vadodara Junction', city: 'Vadodara', state: 'Gujarat', platforms: 7 },
  { code: 'ST', name: 'Surat', city: 'Surat', state: 'Gujarat', platforms: 4 },
  { code: 'UDN', name: 'Udhna Junction', city: 'Surat', state: 'Gujarat', platforms: 5 },
  { code: 'RJT', name: 'Rajkot Junction', city: 'Rajkot', state: 'Gujarat', platforms: 5 },
  { code: 'BHUJ', name: 'Bhuj (Kutch)', city: 'Bhuj', state: 'Gujarat', platforms: 3 },
  { code: 'GIMB', name: 'Gandhidham Junction', city: 'Gandhidham', state: 'Gujarat', platforms: 3 },
  { code: 'SUNR', name: 'Surendranagar Junction', city: 'Surendranagar', state: 'Gujarat', platforms: 3 },
  { code: 'JAM', name: 'Jamnagar', city: 'Jamnagar', state: 'Gujarat', platforms: 3 },
  { code: 'DWK', name: 'Dwarka (Lord Krishna Temple)', city: 'Dwarka', state: 'Gujarat', platforms: 3 },
  { code: 'OKHA', name: 'Okha', city: 'Okha', state: 'Gujarat', platforms: 3 },
  { code: 'PBR', name: 'Porbandar', city: 'Porbandar', state: 'Gujarat', platforms: 3 },
  { code: 'JND', name: 'Junagadh Junction', city: 'Junagadh', state: 'Gujarat', platforms: 5 },
  { code: 'VRL', name: 'Veraval Junction (Somnath Temple Gateway)', city: 'Veraval / Somnath', state: 'Gujarat', platforms: 3 },
  { code: 'SMNH', name: 'Shri Mata Vaishno Devi Somnath', city: 'Somnath', state: 'Gujarat', platforms: 2 },
  { code: 'BVC', name: 'Bhavnagar Terminus', city: 'Bhavnagar', state: 'Gujarat', platforms: 3 },
  { code: 'BTD', name: 'Botad Junction', city: 'Botad', state: 'Gujarat', platforms: 4 },
  { code: 'GDA', name: 'Godhra Junction', city: 'Godhra', state: 'Gujarat', platforms: 3 },
  { code: 'ANND', name: 'Anand Junction (Amul Dairy Capital)', city: 'Anand', state: 'Gujarat', platforms: 5 },
  { code: 'ND', name: 'Nadiad Junction', city: 'Nadiad', state: 'Gujarat', platforms: 4 },
  { code: 'BH', name: 'Bharuch Junction', city: 'Bharuch', state: 'Gujarat', platforms: 4 },
  { code: 'AKV', name: 'Ankleshwar Junction', city: 'Ankleshwar', state: 'Gujarat', platforms: 4 },
  { code: 'BL', name: 'Valsad', city: 'Valsad', state: 'Gujarat', platforms: 5 },
  { code: 'VAPI', name: 'Vapi', city: 'Vapi / Daman', state: 'Gujarat', platforms: 3 },
  { code: 'NVS', name: 'Navsari', city: 'Navsari', state: 'Gujarat', platforms: 3 },
  { code: 'MSH', name: 'Mahesana Junction', city: 'Mehsana', state: 'Gujarat', platforms: 6 },
  { code: 'PNU', name: 'Palanpur Junction', city: 'Palanpur', state: 'Gujarat', platforms: 3 },
  { code: 'GNC', name: 'Gandhinagar Capital', city: 'Gandhinagar', state: 'Gujarat', platforms: 3 },
  { code: 'MVI', name: 'Morbi', city: 'Morbi', state: 'Gujarat', platforms: 2 },
  { code: 'WKR', name: 'Wankaner Junction', city: 'Wankaner', state: 'Gujarat', platforms: 4 },
  { code: 'HAPA', name: 'Hapa', city: 'Jamnagar', state: 'Gujarat', platforms: 3 },

  // Rajasthan
  { code: 'JP', name: 'Jaipur Junction (Pink City)', city: 'Jaipur', state: 'Rajasthan', platforms: 8 },
  { code: 'GADJ', name: 'Gandhinagar Jaipur', city: 'Jaipur', state: 'Rajasthan', platforms: 2 },
  { code: 'DKBJ', name: 'Dahar Ka Balaji', city: 'Jaipur', state: 'Rajasthan', platforms: 2 },
  { code: 'JU', name: 'Jodhpur Junction (Blue City)', city: 'Jodhpur', state: 'Rajasthan', platforms: 5 },
  { code: 'BGKT', name: 'Bhagat Ki Kothi', city: 'Jodhpur', state: 'Rajasthan', platforms: 3 },
  { code: 'KOTA', name: 'Kota Junction', city: 'Kota', state: 'Rajasthan', platforms: 6 },
  { code: 'BKN', name: 'Bikaner Junction', city: 'Bikaner', state: 'Rajasthan', platforms: 6 },
  { code: 'LGH', name: 'Lalgarh Junction', city: 'Bikaner', state: 'Rajasthan', platforms: 3 },
  { code: 'AII', name: 'Ajmer Junction', city: 'Ajmer', state: 'Rajasthan', platforms: 5 },
  { code: 'MDJN', name: 'Madar Junction', city: 'Ajmer', state: 'Rajasthan', platforms: 3 },
  { code: 'UDZ', name: 'Udaipur City (City of Lakes)', city: 'Udaipur', state: 'Rajasthan', platforms: 5 },
  { code: 'RPZ', name: 'Ranapratapnagar', city: 'Udaipur', state: 'Rajasthan', platforms: 2 },
  { code: 'ABR', name: 'Abu Road (Mount Abu)', city: 'Mount Abu / Sirohi', state: 'Rajasthan', platforms: 3 },
  { code: 'COR', name: 'Chittaurgarh Junction', city: 'Chittorgarh', state: 'Rajasthan', platforms: 5 },
  { code: 'BHL', name: 'Bhilwara', city: 'Bhilwara', state: 'Rajasthan', platforms: 3 },
  { code: 'FL', name: 'Phulera Junction', city: 'Phulera', state: 'Rajasthan', platforms: 5 },
  { code: 'KRH', name: 'Khairthal', city: 'Alwar', state: 'Rajasthan', platforms: 2 },
  { code: 'AWR', name: 'Alwar Junction', city: 'Alwar', state: 'Rajasthan', platforms: 3 },
  { code: 'BTE', name: 'Bharatpur Junction (Keoladeo Bird Sanctuary)', city: 'Bharatpur', state: 'Rajasthan', platforms: 3 },
  { code: 'BXN', name: 'Bayana Junction', city: 'Bayana', state: 'Rajasthan', platforms: 3 },
  { code: 'HAN', name: 'Hindaun City', city: 'Hindaun', state: 'Rajasthan', platforms: 2 },
  { code: 'GGC', name: 'Gangapur City', city: 'Gangapur City', state: 'Rajasthan', platforms: 3 },
  { code: 'SWM', name: 'Sawai Madhopur Junction (Ranthambore Tiger Reserve)', city: 'Sawai Madhopur', state: 'Rajasthan', platforms: 4 },
  { code: 'SGNR', name: 'Shri Ganganagar Junction', city: 'Sri Ganganagar', state: 'Rajasthan', platforms: 3 },
  { code: 'HMH', name: 'Hanumangarh Junction', city: 'Hanumangarh', state: 'Rajasthan', platforms: 3 },
  { code: 'SOG', name: 'Suratgarh Junction', city: 'Suratgarh', state: 'Rajasthan', platforms: 3 },
  { code: 'JSM', name: 'Jaisalmer (Golden City / Thar Desert)', city: 'Jaisalmer', state: 'Rajasthan', platforms: 3 },
  { code: 'BME', name: 'Barmer', city: 'Barmer', state: 'Rajasthan', platforms: 3 },
  { code: 'NGO', name: 'Nagaur', city: 'Nagaur', state: 'Rajasthan', platforms: 2 },
  { code: 'DNA', name: 'Degana Junction', city: 'Degana', state: 'Rajasthan', platforms: 3 },
  { code: 'MTD', name: 'Merta Road Junction', city: 'Merta', state: 'Rajasthan', platforms: 4 },
  { code: 'MJ', name: 'Marwar Junction', city: 'Marwar', state: 'Rajasthan', platforms: 5 },
  { code: 'FA', name: 'Falna', city: 'Falna', state: 'Rajasthan', platforms: 3 },
  { code: 'RANI', name: 'Rani', city: 'Rani', state: 'Rajasthan', platforms: 2 },
  { code: 'PDWA', name: 'Pindwara', city: 'Pindwara', state: 'Rajasthan', platforms: 2 },
  { code: 'CNA', name: 'Chanderiya', city: 'Chittorgarh', state: 'Rajasthan', platforms: 2 },
  { code: 'NMH', name: 'Nimach (Neemuch)', city: 'Neemuch', state: 'MP / Rajasthan border', platforms: 2 },
  { code: 'MDS', name: 'Mandsaur', city: 'Mandsaur', state: 'MP / Rajasthan border', platforms: 2 },
  { code: 'RTM', name: 'Ratlam Junction', city: 'Ratlam', state: 'Madhya Pradesh', platforms: 7 },

  // Punjab, Haryana & Chandigarh
  { code: 'ASR', name: 'Amritsar Junction (Golden Temple)', city: 'Amritsar', state: 'Punjab', platforms: 7 },
  { code: 'LDH', name: 'Ludhiana Junction', city: 'Ludhiana', state: 'Punjab', platforms: 7 },
  { code: 'JUC', name: 'Jalandhar City Junction', city: 'Jalandhar', state: 'Punjab', platforms: 5 },
  { code: 'JRC', name: 'Jalandhar Cantt', city: 'Jalandhar', state: 'Punjab', platforms: 3 },
  { code: 'CDG', name: 'Chandigarh Junction', city: 'Chandigarh', state: 'Chandigarh UT', platforms: 6 },
  { code: 'UMB', name: 'Ambala Cantt Junction', city: 'Ambala', state: 'Haryana', platforms: 8 },
  { code: 'UBC', name: 'Ambala City', city: 'Ambala', state: 'Haryana', platforms: 2 },
  { code: 'KLK', name: 'Kalka (Kalka-Shimla Toy Train)', city: 'Kalka / Panchkula', state: 'Haryana', platforms: 3 },
  { code: 'BTI', name: 'Bathinda Junction', city: 'Bathinda', state: 'Punjab', platforms: 7 },
  { code: 'PTK', name: 'Pathankot Junction', city: 'Pathankot', state: 'Punjab', platforms: 4 },
  { code: 'PTKC', name: 'Pathankot Cantt', city: 'Pathankot', state: 'Punjab', platforms: 2 },
  { code: 'FZR', name: 'Firozpur Cantt Junction', city: 'Firozpur', state: 'Punjab', platforms: 4 },
  { code: 'PGW', name: 'Phagwara Junction', city: 'Phagwara', state: 'Punjab', platforms: 2 },
  { code: 'BEAS', name: 'Beas Junction', city: 'Beas', state: 'Punjab', platforms: 2 },
  { code: 'SIR', name: 'Sirhind Junction', city: 'Sirhind / Fatehgarh Sahib', state: 'Punjab', platforms: 3 },
  { code: 'RPJ', name: 'Rajpura Junction', city: 'Rajpura', state: 'Punjab', platforms: 3 },
  { code: 'PNP', name: 'Panipat Junction', city: 'Panipat', state: 'Haryana', platforms: 5 },
  { code: 'KKDE', name: 'Kurukshetra Junction (Mahabharata Land)', city: 'Kurukshetra', state: 'Haryana', platforms: 4 },
  { code: 'KUN', name: 'Karnal', city: 'Karnal', state: 'Haryana', platforms: 3 },
  { code: 'SNP', name: 'Sonipat Junction', city: 'Sonipat', state: 'Haryana', platforms: 4 },
  { code: 'ROK', name: 'Rohtak Junction', city: 'Rohtak', state: 'Haryana', platforms: 3 },
  { code: 'BNW', name: 'Bhiwani Junction', city: 'Bhiwani', state: 'Haryana', platforms: 3 },
  { code: 'HSR', name: 'Hisar Junction', city: 'Hisar', state: 'Haryana', platforms: 5 },
  { code: 'RE', name: 'Rewari Junction', city: 'Rewari', state: 'Haryana', platforms: 8 },

  // Jammu & Kashmir & Ladakh
  { code: 'JAT', name: 'Jammu Tawi', city: 'Jammu', state: 'Jammu and Kashmir', platforms: 4 },
  { code: 'SVDK', name: 'Shri Mata Vaishno Devi Katra', city: 'Katra', state: 'Jammu and Kashmir', platforms: 5 },
  { code: 'UHP', name: 'MCTM Udhampur', city: 'Udhampur', state: 'Jammu and Kashmir', platforms: 3 },
  { code: 'SINA', name: 'Srinagar (Kashmir Valley)', city: 'Srinagar', state: 'Jammu and Kashmir', platforms: 3 },
  { code: 'BDGM', name: 'Badgam', city: 'Badgam', state: 'Jammu and Kashmir', platforms: 3 },
  { code: 'ANT', name: 'Anantnag', city: 'Anantnag', state: 'Jammu and Kashmir', platforms: 2 },
  { code: 'QG', name: 'Qazigund', city: 'Qazigund', state: 'Jammu and Kashmir', platforms: 2 },
  { code: 'BAHL', name: 'Banihal (Pir Panjal Tunnel Link)', city: 'Banihal', state: 'Jammu and Kashmir', platforms: 3 },
  { code: 'BRML', name: 'Baramulla', city: 'Baramulla', state: 'Jammu and Kashmir', platforms: 2 },
  { code: 'SXM', name: 'Sopore', city: 'Sopore', state: 'Jammu and Kashmir', platforms: 2 },

  // Madhya Pradesh
  { code: 'BPL', name: 'Bhopal Junction', city: 'Bhopal', state: 'Madhya Pradesh', platforms: 6 },
  { code: 'RKMP', name: 'Rani Kamlapati (Habibganj - World Class Station)', city: 'Bhopal', state: 'Madhya Pradesh', platforms: 5 },
  { code: 'INDB', name: 'Indore Junction (Cleanest City in India)', city: 'Indore', state: 'Madhya Pradesh', platforms: 6 },
  { code: 'JBP', name: 'Jabalpur Junction (Bhedaghat Marble Rocks)', city: 'Jabalpur', state: 'Madhya Pradesh', platforms: 6 },
  { code: 'GWL', name: 'Gwalior Junction', city: 'Gwalior', state: 'Madhya Pradesh', platforms: 5 },
  { code: 'UJN', name: 'Ujjain Junction (Mahakaleshwar Jyotirlinga)', city: 'Ujjain', state: 'Madhya Pradesh', platforms: 8 },
  { code: 'ET', name: 'Itarsi Junction (One of biggest junctions in India)', city: 'Itarsi', state: 'Madhya Pradesh', platforms: 8 },
  { code: 'KTE', name: 'Katni Junction', city: 'Katni', state: 'Madhya Pradesh', platforms: 7 },
  { code: 'KMZ', name: 'Katni Murwara', city: 'Katni', state: 'Madhya Pradesh', platforms: 5 },
  { code: 'STA', name: 'Satna Junction (Khajuraho Gateway)', city: 'Satna', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'KURJ', name: 'Khajuraho (UNESCO Heritage Temples)', city: 'Khajuraho', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'REWA', name: 'Rewa', city: 'Rewa', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'BINA', name: 'Bina Junction', city: 'Bina', state: 'Madhya Pradesh', platforms: 6 },
  { code: 'SGO', name: 'Saugor (Sagar)', city: 'Sagar', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'DMO', name: 'Damoh', city: 'Damoh', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'PPI', name: 'Pipariya (Pachmarhi Hill Station Gateway)', city: 'Pipariya', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'GAR', name: 'Gadarwara', city: 'Gadarwara', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'NU', name: 'Narsinghpur', city: 'Narsinghpur', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'KNW', name: 'Khandwa Junction', city: 'Khandwa / Omkareshwar', state: 'Madhya Pradesh', platforms: 5 },
  { code: 'HD', name: 'Harda', city: 'Harda', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'DWX', name: 'Dewas Junction', city: 'Dewas', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'NAD', name: 'Nagda Junction', city: 'Nagda', state: 'Madhya Pradesh', platforms: 5 },
  { code: 'SHRN', name: 'Sant Hirdaram Nagar', city: 'Bhopal', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'MHOW', name: 'Dr. Ambedkar Nagar (Mhow)', city: 'Mhow / Indore', state: 'Madhya Pradesh', platforms: 4 },
  { code: 'CWA', name: 'Chhindwara Junction', city: 'Chhindwara', state: 'Madhya Pradesh', platforms: 3 },

  // Odisha
  { code: 'BBS', name: 'Bhubaneswar (Smart City Capital)', city: 'Bhubaneswar', state: 'Odisha', platforms: 6 },
  { code: 'CTC', name: 'Cuttack Junction (Silver City)', city: 'Cuttack', state: 'Odisha', platforms: 5 },
  { code: 'PURI', name: 'Puri (Lord Jagannath Dham)', city: 'Puri', state: 'Odisha', platforms: 8 },
  { code: 'ROU', name: 'Rourkela Junction (Steel City)', city: 'Rourkela', state: 'Odisha', platforms: 5 },
  { code: 'BAM', name: 'Brahmapur (Silk City)', city: 'Brahmapur', state: 'Odisha', platforms: 4 },
  { code: 'BLS', name: 'Balasore', city: 'Balasore', state: 'Odisha', platforms: 4 },
  { code: 'BHC', name: 'Bhadrak', city: 'Bhadrak', state: 'Odisha', platforms: 4 },
  { code: 'SBP', name: 'Sambalpur Junction', city: 'Sambalpur', state: 'Odisha', platforms: 4 },
  { code: 'SBPY', name: 'Sambalpur City', city: 'Sambalpur', state: 'Odisha', platforms: 2 },
  { code: 'JSG', name: 'Jharsuguda Junction', city: 'Jharsuguda', state: 'Odisha', platforms: 5 },
  { code: 'JSGR', name: 'Jharsuguda Road', city: 'Jharsuguda', state: 'Odisha', platforms: 3 },
  { code: 'TIG', name: 'Titlagarh Junction', city: 'Titlagarh', state: 'Odisha', platforms: 3 },
  { code: 'RGDA', name: 'Rayagada', city: 'Rayagada', state: 'Odisha', platforms: 3 },
  { code: 'KBJ', name: 'Kantabanji', city: 'Kantabanji', state: 'Odisha', platforms: 2 },
  { code: 'BLGR', name: 'Balangir', city: 'Balangir', state: 'Odisha', platforms: 2 },
  { code: 'ANGL', name: 'Angul', city: 'Angul', state: 'Odisha', platforms: 3 },
  { code: 'DNKL', name: 'Dhenkanal', city: 'Dhenkanal', state: 'Odisha', platforms: 3 },
  { code: 'KUR', name: 'Khurda Road Junction', city: 'Khurda / Bhubaneswar', state: 'Odisha', platforms: 7 },
  { code: 'JJKR', name: 'Jajpur Keonjhar Road', city: 'Jajpur', state: 'Odisha', platforms: 4 },

  // Jharkhand
  { code: 'RNC', name: 'Ranchi Junction', city: 'Ranchi', state: 'Jharkhand', platforms: 6 },
  { code: 'HTE', name: 'Hatia', city: 'Ranchi', state: 'Jharkhand', platforms: 3 },
  { code: 'TATA', name: 'Tatanagar Junction (Jamshedpur)', city: 'Jamshedpur', state: 'Jharkhand', platforms: 6 },
  { code: 'DHN', name: 'Dhanbad Junction (Coal Capital of India)', city: 'Dhanbad', state: 'Jharkhand', platforms: 8 },
  { code: 'BKSC', name: 'Bokaro Steel City', city: 'Bokaro', state: 'Jharkhand', platforms: 4 },
  { code: 'GMO', name: 'NSCB Gomoh Junction', city: 'Gomoh', state: 'Jharkhand', platforms: 6 },
  { code: 'PNME', name: 'Parasnath (Shikharji Jain Pilgrimage)', city: 'Parasnath', state: 'Jharkhand', platforms: 4 },
  { code: 'KQR', name: 'Koderma Junction', city: 'Koderma', state: 'Jharkhand', platforms: 6 },
  { code: 'HZBN', name: 'Hazaribagh Town', city: 'Hazaribagh', state: 'Jharkhand', platforms: 2 },
  { code: 'BRKA', name: 'Barkakana Junction', city: 'Barkakana / Ramgarh', state: 'Jharkhand', platforms: 5 },
  { code: 'JSME', name: 'Jasidih Junction (Baba Baidyanath Dham Gateway)', city: 'Deoghar', state: 'Jharkhand', platforms: 5 },
  { code: 'MDP', name: 'Madhupur Junction', city: 'Madhupur', state: 'Jharkhand', platforms: 4 },
  { code: 'DGHR', name: 'Deoghar Junction', city: 'Deoghar', state: 'Jharkhand', platforms: 3 },
  { code: 'BDME', name: 'Baidyanathdham Deoghar', city: 'Deoghar', state: 'Jharkhand', platforms: 2 },
  { code: 'GHD', name: 'Garhwa Road Junction', city: 'Garhwa', state: 'Jharkhand', platforms: 3 },
  { code: 'DTO', name: 'Daltonganj (Medininagar)', city: 'Medininagar', state: 'Jharkhand', platforms: 3 },
  { code: 'LTHR', name: 'Latehar', city: 'Latehar', state: 'Jharkhand', platforms: 2 },
  { code: 'CRJ', name: 'Chittaranjan (Locomotive Works)', city: 'Chittaranjan', state: 'Jharkhand / WB Border', platforms: 3 },
  { code: 'CKP', name: 'Chakradharpur', city: 'Chakradharpur', state: 'Jharkhand', platforms: 3 },
  { code: 'DPS', name: 'Dangoaposi', city: 'Dangoaposi', state: 'Jharkhand', platforms: 3 },

  // Chhattisgarh
  { code: 'R', name: 'Raipur Junction', city: 'Raipur', state: 'Chhattisgarh', platforms: 7 },
  { code: 'BSP', name: 'Bilaspur Junction (SECR HQ)', city: 'Bilaspur', state: 'Chhattisgarh', platforms: 8 },
  { code: 'DURG', name: 'Durg Junction', city: 'Durg / Bhilai', state: 'Chhattisgarh', platforms: 6 },
  { code: 'BPHB', name: 'Bhilai Power House', city: 'Bhilai', state: 'Chhattisgarh', platforms: 2 },
  { code: 'RJN', name: 'Raj Nandgaon', city: 'Rajnandgaon', state: 'Chhattisgarh', platforms: 3 },
  { code: 'RIG', name: 'Raigarh', city: 'Raigarh', state: 'Chhattisgarh', platforms: 3 },
  { code: 'CPH', name: 'Champa Junction', city: 'Champa', state: 'Chhattisgarh', platforms: 3 },
  { code: 'KRBA', name: 'Korba (Power Hub)', city: 'Korba', state: 'Chhattisgarh', platforms: 3 },
  { code: 'APR', name: 'Anuppur Junction', city: 'Anuppur / Amarkantak', state: 'Chhattisgarh / MP border', platforms: 4 },
  { code: 'ABKP', name: 'Ambikapur', city: 'Ambikapur', state: 'Chhattisgarh', platforms: 3 },
  { code: 'BYT', name: 'Bhatapara', city: 'Bhatapara', state: 'Chhattisgarh', platforms: 4 },
  { code: 'TLD', name: 'Tilda Neora', city: 'Tilda', state: 'Chhattisgarh', platforms: 2 },
  { code: 'PND', name: 'Pendra Road', city: 'Pendra', state: 'Chhattisgarh', platforms: 3 },
  { code: 'JHB', name: 'Jashpurnagar', city: 'Jashpur', state: 'Chhattisgarh', platforms: 2 },
  { code: 'JDB', name: 'Jagdalpur (Bastar Heritage)', city: 'Jagdalpur', state: 'Chhattisgarh', platforms: 3 },

  // Assam & North Eastern States
  { code: 'GHY', name: 'Guwahati (Gateway to Northeast India)', city: 'Guwahati', state: 'Assam', platforms: 7 },
  { code: 'KYQ', name: 'Kamakhya Junction (Maa Kamakhya Temple)', city: 'Guwahati', state: 'Assam', platforms: 4 },
  { code: 'DBRG', name: 'Dibrugarh (Tea City of India)', city: 'Dibrugarh', state: 'Assam', platforms: 5 },
  { code: 'DBRT', name: 'Dibrugarh Town', city: 'Dibrugarh', state: 'Assam', platforms: 3 },
  { code: 'NTSK', name: 'New Tinsukia Junction', city: 'Tinsukia', state: 'Assam', platforms: 4 },
  { code: 'TSK', name: 'Tinsukia Junction', city: 'Tinsukia', state: 'Assam', platforms: 2 },
  { code: 'LMG', name: 'Lumding Junction', city: 'Lumding', state: 'Assam', platforms: 5 },
  { code: 'FKG', name: 'Furkating Junction (Kaziranga Gateway)', city: 'Furkating / Golaghat', state: 'Assam', platforms: 3 },
  { code: 'MXN', name: 'Mariani Junction (Jorhat Gateway)', city: 'Mariani / Jorhat', state: 'Assam', platforms: 3 },
  { code: 'JTTN', name: 'Jorhat Town', city: 'Jorhat', state: 'Assam', platforms: 2 },
  { code: 'SLGR', name: 'Simaluguri Junction', city: 'Sivasagar', state: 'Assam', platforms: 3 },
  { code: 'NBQ', name: 'New Bongaigaon Junction', city: 'Bongaigaon', state: 'Assam', platforms: 5 },
  { code: 'RNY', name: 'Rangiya Junction', city: 'Rangiya', state: 'Assam', platforms: 5 },
  { code: 'RPAN', name: 'Rangapara North Junction', city: 'Tezpur', state: 'Assam', platforms: 3 },
  { code: 'TZTB', name: 'Tezpur', city: 'Tezpur', state: 'Assam', platforms: 2 },
  { code: 'BPB', name: 'Badarpur Junction (Barak Valley)', city: 'Badarpur / Karimganj', state: 'Assam', platforms: 3 },
  { code: 'SCL', name: 'Silchar', city: 'Silchar', state: 'Assam', platforms: 3 },
  { code: 'DPU', name: 'Diphu', city: 'Diphu / Karbi Anglong', state: 'Assam', platforms: 2 },
  { code: 'AGTL', name: 'Agartala (Tripura Capital)', city: 'Agartala', state: 'Tripura', platforms: 3 },
  { code: 'DMR', name: 'Dharmanagar', city: 'Dharmanagar', state: 'Tripura', platforms: 3 },
  { code: 'UDRP', name: 'Udaipur Tripura', city: 'Udaipur', state: 'Tripura', platforms: 2 },
  { code: 'SBRM', name: 'Sabroom (Maitri Setu Bangladesh Border)', city: 'Sabroom', state: 'Tripura', platforms: 3 },
  { code: 'NHLN', name: 'Naharlagun (Itanagar Capital Link)', city: 'Naharlagun / Itanagar', state: 'Arunachal Pradesh', platforms: 3 },
  { code: 'DMV', name: 'Dimapur (Nagaland Gateway)', city: 'Dimapur', state: 'Nagaland', platforms: 3 },
  { code: 'BPRD', name: 'Barpeta Road', city: 'Barpeta', state: 'Assam', platforms: 3 },
  { code: 'NLV', name: 'Nalbari', city: 'Nalbari', state: 'Assam', platforms: 2 },
  { code: 'TIHU', name: 'Tihu', city: 'Tihu', state: 'Assam', platforms: 2 },
  { code: 'CPK', name: 'Chaparmukh Junction', city: 'Nagaon', state: 'Assam', platforms: 3 },
  { code: 'HJI', name: 'Hojai', city: 'Hojai', state: 'Assam', platforms: 3 },

  // Uttarakhand & Himachal Pradesh
  { code: 'HW', name: 'Haridwar (Ganga Ghats & Kumbh Mela)', city: 'Haridwar', state: 'Uttarakhand', platforms: 6 },
  { code: 'DDN', name: 'Dehradun (Capital of Uttarakhand)', city: 'Dehradun', state: 'Uttarakhand', platforms: 5 },
  { code: 'RK', name: 'Roorkee (IIT Roorkee)', city: 'Roorkee', state: 'Uttarakhand', platforms: 3 },
  { code: 'YNRK', name: 'Yog Nagari Rishikesh', city: 'Rishikesh', state: 'Uttarakhand', platforms: 3 },
  { code: 'RKSH', name: 'Rishikesh', city: 'Rishikesh', state: 'Uttarakhand', platforms: 2 },
  { code: 'KGM', name: 'Kathgodam (Nainital Gateway)', city: 'Kathgodam / Haldwani', state: 'Uttarakhand', platforms: 3 },
  { code: 'LKU', name: 'Lalkuan Junction', city: 'Lalkuan', state: 'Uttarakhand', platforms: 3 },
  { code: 'RMR', name: 'Ramnagar (Jim Corbett National Park)', city: 'Ramnagar', state: 'Uttarakhand', platforms: 2 },
  { code: 'KPV', name: 'Kashipur Junction', city: 'Kashipur', state: 'Uttarakhand', platforms: 3 },
  { code: 'TPU', name: 'Tanakpur (Purnagiri Temple)', city: 'Tanakpur', state: 'Uttarakhand', platforms: 3 },
  { code: 'SML', name: 'Shimla (Toy Train Terminus)', city: 'Shimla', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'UHL', name: 'Una Himachal (Vande Bharat Stop)', city: 'Una', state: 'Himachal Pradesh', platforms: 3 },
  { code: 'AADR', name: 'Amb Andaura', city: 'Amb / Una', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'JDNX', name: 'Joginder Nagar', city: 'Joginder Nagar', state: 'Himachal Pradesh', platforms: 2 },

  // Goa
  { code: 'MAO', name: 'Madgaon Junction', city: 'Margao / South Goa', state: 'Goa', platforms: 4 },
  { code: 'KRMI', name: 'Karmali (Old Goa & North Goa Heritage)', city: 'Karmali / Panaji', state: 'Goa', platforms: 2 },
  { code: 'THVM', name: 'Thivim (North Goa Calangute/Baga Beaches)', city: 'Thivim / Mapusa', state: 'Goa', platforms: 2 },
  { code: 'VSG', name: 'Vasco-da-Gama Terminus', city: 'Vasco da Gama', state: 'Goa', platforms: 3 },
  { code: 'CNO', name: 'Canacona (Palolem Beach)', city: 'Canacona', state: 'Goa', platforms: 2 },
  { code: 'PERN', name: 'Pernem (Arambol & Mandrem North Goa)', city: 'Pernem', state: 'Goa', platforms: 2 },
  { code: 'SVM', name: 'Sanvordem Curchorem', city: 'Curchorem', state: 'Goa', platforms: 2 },
  { code: 'QLM', name: 'Kulem (Dudhsagar Falls Junction)', city: 'Kulem', state: 'Goa', platforms: 3 },

  // ============================================================================
  // COMPLETE NORTHEAST INDIA EXPANSION (MEGHALAYA, MANIPUR, MIZORAM, NAGALAND, ARUNACHAL, SIKKIM, TRIPURA, ASSAM)
  // ============================================================================
  // Meghalaya
  { code: 'MNDH', name: 'Mendipathar (Meghalaya State Railhead)', city: 'Mendipathar / North Garo Hills', state: 'Meghalaya', platforms: 2 },
  { code: 'SHLG', name: 'Shillong Out Agency (via Guwahati Railhead)', city: 'Shillong', state: 'Meghalaya', platforms: 2 },
  // Manipur
  { code: 'JRBM', name: 'Jiribam Railway Station', city: 'Jiribam', state: 'Manipur', platforms: 3 },
  { code: 'KNSG', name: 'Khongsang (Imphal Line New Terminal)', city: 'Khongsang / Tamenglong', state: 'Manipur', platforms: 3 },
  { code: 'VNGP', name: 'Vangaichungpao', city: 'Jiribam', state: 'Manipur', platforms: 2 },
  { code: 'RNGL', name: 'Rani Gaidinliu (Kaimai Road)', city: 'Tamenglong', state: 'Manipur', platforms: 2 },
  { code: 'IMPH', name: 'Imphal Capital Terminal (NFR Project)', city: 'Imphal', state: 'Manipur', platforms: 4 },
  // Mizoram
  { code: 'BHRB', name: 'Bairabi Junction (Mizoram Railhead)', city: 'Bairabi / Kolasib', state: 'Mizoram', platforms: 3 },
  { code: 'SRNG', name: 'Sairang (Aizawl Capital Railhead)', city: 'Aizawl / Sairang', state: 'Mizoram', platforms: 3 },
  { code: 'HRTK', name: 'Hortoki', city: 'Kolasib', state: 'Mizoram', platforms: 2 },
  { code: 'KAWN', name: 'Kawnpui', city: 'Kolasib', state: 'Mizoram', platforms: 2 },
  { code: 'MUAL', name: 'Mualkhang', city: 'Aizawl', state: 'Mizoram', platforms: 2 },
  // Nagaland
  { code: 'SKHV', name: 'Shokhuvi (Dhansiri-Zubza Kohima Line)', city: 'Chümoukedima / Dimapur', state: 'Nagaland', platforms: 3 },
  { code: 'ZBZA', name: 'Zubza (Kohima Capital Railhead)', city: 'Kohima', state: 'Nagaland', platforms: 3 },
  // Arunachal Pradesh
  { code: 'BHLP', name: 'Bhalukpong (Kameng Gateway)', city: 'Bhalukpong / Tawang Route', state: 'Arunachal Pradesh', platforms: 2 },
  { code: 'MZS', name: 'Murkongselek (Pasighat Railhead)', city: 'Jonai / Pasighat', state: 'Arunachal Pradesh', platforms: 3 },
  { code: 'GMP', name: 'Gumto', city: 'Papum Pare', state: 'Arunachal Pradesh', platforms: 2 },
  // Sikkim
  { code: 'RNPO', name: 'Rangpo (Sikkim Gateway Railhead)', city: 'Rangpo / Pakyong', state: 'Sikkim', platforms: 3 },
  { code: 'SVK', name: 'Sivok (Sevoke Sikkim-Darjeeling Link)', city: 'Sevoke', state: 'Sikkim', platforms: 3 },
  // Tripura
  { code: 'SBBR', name: 'Sabroom (Southernmost Tripura Border Terminal)', city: 'Sabroom', state: 'Tripura', platforms: 3 },
  { code: 'UDPU', name: 'Udaipur Tripura (Tripura Sundari Temple)', city: 'Udaipur', state: 'Tripura', platforms: 2 },
  { code: 'ABSA', name: 'Ambassa', city: 'Dhalai', state: 'Tripura', platforms: 3 },
  { code: 'KUGT', name: 'Kumarghat', city: 'Unakoti', state: 'Tripura', platforms: 2 },
  { code: 'BLNI', name: 'Belonia', city: 'South Tripura', state: 'Tripura', platforms: 2 },
  // Assam Additional
  { code: 'RNY', name: 'Rangiya Junction', city: 'Rangiya', state: 'Assam', platforms: 5 },
  { code: 'NBQ', name: 'New Bongaigaon Junction', city: 'Bongaigaon', state: 'Assam', platforms: 5 },
  { code: 'GLPT', name: 'Goalpara Town', city: 'Goalpara', state: 'Assam', platforms: 3 },
  { code: 'KOJ', name: 'Kokrajhar', city: 'Kokrajhar', state: 'Assam', platforms: 3 },
  { code: 'TZTB', name: 'Dekargaon (Tezpur)', city: 'Tezpur', state: 'Assam', platforms: 2 },
  { code: 'NLP', name: 'North Lakhimpur', city: 'Lakhimpur', state: 'Assam', platforms: 3 },
  { code: 'Dhem', name: 'Dhemaji', city: 'Dhemaji', state: 'Assam', platforms: 2 },
  { code: 'SLGR', name: 'Simaluguri Junction (Sivasagar)', city: 'Sivasagar', state: 'Assam', platforms: 3 },
  { code: 'MXN', name: 'Mariani Junction', city: 'Jorhat', state: 'Assam', platforms: 4 },
  { code: 'DPU', name: 'Diphu (Karbi Anglong)', city: 'Diphu', state: 'Assam', platforms: 3 },
  { code: 'NHGJ', name: 'New Haflong (Dima Hasao Hill Station)', city: 'Haflong', state: 'Assam', platforms: 3 },
  { code: 'BPB', name: 'Badarpur Junction', city: 'Karimganj', state: 'Assam', platforms: 4 },
  { code: 'KXJ', name: 'Karimganj Junction', city: 'Karimganj', state: 'Assam', platforms: 3 },

  // ============================================================================
  // JAMMU & KASHMIR (USBRL CHENAB BRIDGE LINE), LADAKH, HIMACHAL & UTTARAKHAND
  // ============================================================================
  { code: 'SGLD', name: 'Sangaldan (USBRL Chenab Valley)', city: 'Ramban', state: 'Jammu and Kashmir', platforms: 3 },
  { code: 'RASI', name: 'Reasi (World Highest Chenab Rail Bridge)', city: 'Reasi', state: 'Jammu and Kashmir', platforms: 3 },
  { code: 'QAZG', name: 'Qazigund (Pir Panjal Tunnel Gateway)', city: 'Kulgam / Anantnag', state: 'Jammu and Kashmir', platforms: 2 },
  { code: 'ANT', name: 'Anantnag', city: 'Anantnag', state: 'Jammu and Kashmir', platforms: 2 },
  { code: 'AWP', name: 'Awantipura', city: 'Pulwama', state: 'Jammu and Kashmir', platforms: 2 },
  { code: 'BDGM', name: 'Budgam (Kashmir Valley Depot Hub)', city: 'Budgam', state: 'Jammu and Kashmir', platforms: 3 },
  { code: 'SOPR', name: 'Sopore', city: 'Baramulla', state: 'Jammu and Kashmir', platforms: 2 },
  { code: 'LEH', name: 'Leh Bilaspur-Manali-Leh Terminal (Surveyed Rail Outpost)', city: 'Leh', state: 'Ladakh UT', platforms: 2 },
  { code: 'KRGL', name: 'Kargil Outpost Station', city: 'Kargil', state: 'Ladakh UT', platforms: 2 },
  { code: 'DLPC', name: 'Daulatpur Chowk', city: 'Una', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'SOL', name: 'Solan (Kalka-Shimla Heritage Line)', city: 'Solan', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'DMP', name: 'Dharampur Himachal', city: 'Solan', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'PLMX', name: 'Palampur Himachal (Kangra Valley Railway)', city: 'Palampur', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'KGRA', name: 'Kangra Mandir', city: 'Kangra', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'JWLS', name: 'Jawalamukhi Road', city: 'Kangra', state: 'Himachal Pradesh', platforms: 2 },
  { code: 'RMU', name: 'Rampur Junction', city: 'Rampur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'KPV', name: 'Kashipur Junction (Jim Corbett)', city: 'Kashipur', state: 'Uttarakhand', platforms: 3 },
  { code: 'RMR', name: 'Ramnagar (Jim Corbett National Park)', city: 'Ramnagar', state: 'Uttarakhand', platforms: 3 },
  { code: 'TPZ', name: 'Tanakpur (Purnagiri & Kailash Gateway)', city: 'Champawat', state: 'Uttarakhand', platforms: 3 },
  { code: 'KTW', name: 'Kotdwar (Lansdowne Gateway)', city: 'Pauri Garhwal', state: 'Uttarakhand', platforms: 2 },

  // ============================================================================
  // UNION TERRITORIES (PUDUCHERRY, DAMAN & DIU, DADRA, ANDAMAN, LAKSHADWEEP)
  // ============================================================================
  { code: 'PDY', name: 'Puducherry (Pondicherry French Quarter)', city: 'Puducherry', state: 'Puducherry UT', platforms: 3 },
  { code: 'VM', name: 'Villupuram Junction (Puducherry Link)', city: 'Villupuram / Puducherry', state: 'Puducherry UT', platforms: 6 },
  { code: 'KIK', name: 'Karaikal (Nagore-Velankanni Corridor)', city: 'Karaikal', state: 'Puducherry UT', platforms: 3 },
  { code: 'MYP', name: 'Mahe (Malabar Coast)', city: 'Mahe', state: 'Puducherry UT', platforms: 2 },
  { code: 'VAPI', name: 'Vapi (Daman & Silvassa Railhead)', city: 'Vapi / Daman / Silvassa', state: 'Dadra & Nagar Haveli and Daman & Diu', platforms: 4 },
  { code: 'DMN', name: 'Daman Coastal Out Agency (via Vapi)', city: 'Daman', state: 'Dadra & Nagar Haveli and Daman & Diu', platforms: 2 },
  { code: 'SLV', name: 'Silvassa Rail Hub (via Vapi)', city: 'Silvassa', state: 'Dadra & Nagar Haveli and Daman & Diu', platforms: 2 },
  { code: 'IXZ', name: 'Sri Vijaya Puram (Port Blair Intermodal Terminal)', city: 'Port Blair', state: 'Andaman and Nicobar Islands', platforms: 2 },
  { code: 'KVT', name: 'Kavaratti (Ernakulam-Lakshadweep Ship-Rail Link)', city: 'Kavaratti', state: 'Lakshadweep', platforms: 2 },

  // ============================================================================
  // ALL-INDIA DISTRICT HEADQUARTERS & HIGH-TRAFFIC JUNCTIONS
  // ============================================================================
  // Uttar Pradesh Additional District Hubs
  { code: 'ETW', name: 'Etawah Junction', city: 'Etawah', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'TDL', name: 'Tundla Junction (Agra-Firozabad)', city: 'Tundla / Firozabad', state: 'Uttar Pradesh', platforms: 7 },
  { code: 'FZD', name: 'Firozabad', city: 'Firozabad', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'HRI', name: 'Hardoi', city: 'Hardoi', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'ON', name: 'Unnao Junction', city: 'Unnao', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'RBL', name: 'Rae Bareli Junction', city: 'Rae Bareli', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'PBH', name: 'Pratapgarh Junction (Maa Belha Devi Dham)', city: 'Pratapgarh', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'JNU', name: 'Jaunpur Junction', city: 'Jaunpur', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'JOP', name: 'Jaunpur City', city: 'Jaunpur', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'AMH', name: 'Azamgarh', city: 'Azamgarh', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'MAU', name: 'Mau Junction', city: 'Mau', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'BUI', name: 'Ballia', city: 'Ballia', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'GCT', name: 'Ghazipur City', city: 'Ghazipur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'DEOS', name: 'Deoria Sadar', city: 'Deoria', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'BST', name: 'Basti', city: 'Basti', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'KLD', name: 'Khalilabad (Sant Kabir Nagar)', city: 'Sant Kabir Nagar', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'SLN', name: 'Sultanpur Junction', city: 'Sultanpur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'AME', name: 'Amethi', city: 'Amethi', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'BNDA', name: 'Banda Junction', city: 'Banda', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'CKTD', name: 'Chitrakootdham Karwi', city: 'Chitrakoot', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'MBA', name: 'Mahoba Junction (Khajuraho Link)', city: 'Mahoba', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'ORAI', name: 'Orai (Jalaun)', city: 'Orai', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'LAR', name: 'Lalitpur Junction', city: 'Lalitpur', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'MZP', name: 'Mirzapur (Vindhyachal)', city: 'Mirzapur', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'BDL', name: 'Vindhyachal', city: 'Mirzapur', state: 'Uttar Pradesh', platforms: 3 },
  { code: 'RBGJ', name: 'Robertsganj (Sonbhadra)', city: 'Sonbhadra', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'CPU', name: 'Chopan Junction', city: 'Sonbhadra', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'FBD', name: 'Farrukhabad Junction', city: 'Farrukhabad', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'KJN', name: 'Kannauj (Perfume City)', city: 'Kannauj', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'MNV', name: 'Mainpuri Junction', city: 'Mainpuri', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'HPU', name: 'Hapur Junction', city: 'Hapur', state: 'Uttar Pradesh', platforms: 5 },
  { code: 'BUL', name: 'Bulandshahr', city: 'Bulandshahr', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'BJO', name: 'Bijnor', city: 'Bijnor', state: 'Uttar Pradesh', platforms: 2 },
  { code: 'NBD', name: 'Najibabad Junction', city: 'Bijnor', state: 'Uttar Pradesh', platforms: 4 },
  { code: 'SHM', name: 'Shalimar (Kolkata Howrah Twin)', city: 'Howrah / Kolkata', state: 'West Bengal', platforms: 5 },

  // Bihar & Jharkhand Additional District Hubs
  { code: 'JHD', name: 'Jehanabad', city: 'Jehanabad', state: 'Bihar', platforms: 3 },
  { code: 'NWD', name: 'Nawada', city: 'Nawada', state: 'Bihar', platforms: 2 },
  { code: 'RGD', name: 'Rajgir (Nalanda Buddhist Circuit)', city: 'Rajgir / Nalanda', state: 'Bihar', platforms: 3 },
  { code: 'BEHS', name: 'Bihar Sharif Junction', city: 'Nalanda', state: 'Bihar', platforms: 3 },
  { code: 'LKR', name: 'Luckeesarai Junction', city: 'Lakhisarai', state: 'Bihar', platforms: 4 },
  { code: 'JMU', name: 'Jamui', city: 'Jamui', state: 'Bihar', platforms: 3 },
  { code: 'BGS', name: 'Begusarai', city: 'Begusarai', state: 'Bihar', platforms: 3 },
  { code: 'KGG', name: 'Khagaria Junction', city: 'Khagaria', state: 'Bihar', platforms: 4 },
  { code: 'MNE', name: 'Mansi Junction', city: 'Khagaria', state: 'Bihar', platforms: 4 },
  { code: 'NNA', name: 'Naugachia', city: 'Bhagalpur', state: 'Bihar', platforms: 3 },
  { code: 'PRNA', name: 'Purnea Junction', city: 'Purnia', state: 'Bihar', platforms: 3 },
  { code: 'KNE', name: 'Kishanganj (Chicken Neck Corridor)', city: 'Kishanganj', state: 'Bihar', platforms: 3 },
  { code: 'ARR', name: 'Araria Court', city: 'Araria', state: 'Bihar', platforms: 2 },
  { code: 'FBG', name: 'Forbesganj Junction', city: 'Araria', state: 'Bihar', platforms: 3 },
  { code: 'SUP', name: 'Supaul', city: 'Supaul', state: 'Bihar', platforms: 2 },
  { code: 'MBI', name: 'Madhubani (Mithila Art Hub)', city: 'Madhubani', state: 'Bihar', platforms: 3 },
  { code: 'JYG', name: 'Jaynagar (India-Nepal Border Terminal)', city: 'Madhubani', state: 'Bihar', platforms: 4 },
  { code: 'SMI', name: 'Sitamarhi Junction', city: 'Sitamarhi', state: 'Bihar', platforms: 5 },
  { code: 'RXL', name: 'Raxaul Junction (Birgunj Nepal Gateway)', city: 'East Champaran', state: 'Bihar', platforms: 4 },
  { code: 'BTH', name: 'Bettiah (West Champaran)', city: 'Bettiah', state: 'Bihar', platforms: 3 },
  { code: 'NKE', name: 'Narkatiaganj Junction', city: 'West Champaran', state: 'Bihar', platforms: 5 },
  { code: 'SV', name: 'Siwan Junction', city: 'Siwan', state: 'Bihar', platforms: 4 },
  { code: 'GPE', name: 'Gopalganj (Thawe Junction)', city: 'Gopalganj', state: 'Bihar', platforms: 3 },
  { code: 'BBU', name: 'Bhabua Road (Kaimur)', city: 'Kaimur', state: 'Bihar', platforms: 3 },
  { code: 'DOS', name: 'Dehri On Sone', city: 'Rohtas', state: 'Bihar', platforms: 5 },
  { code: 'AUBR', name: 'Anugraha Narayan Road (Aurangabad Bihar)', city: 'Aurangabad', state: 'Bihar', platforms: 3 },
  { code: 'GMO', name: 'NSC Bose Gomoh Junction', city: 'Dhanbad', state: 'Jharkhand', platforms: 5 },
  { code: 'CRP', name: 'Chandrapura Junction', city: 'Bokaro', state: 'Jharkhand', platforms: 3 },
  { code: 'BRKA', name: 'Barkakana Junction (Ramgarh)', city: 'Ramgarh', state: 'Jharkhand', platforms: 5 },
  { code: 'DTO', name: 'Daltonganj (Palamu Tiger Reserve)', city: 'Medininagar', state: 'Jharkhand', platforms: 3 },
  { code: 'GHD', name: 'Garhwa Road Junction', city: 'Garhwa', state: 'Jharkhand', platforms: 4 },
  { code: 'CKP', name: 'Chakradharpur', city: 'West Singhbhum', state: 'Jharkhand', platforms: 4 },
  { code: 'SBG', name: 'Sahibganj Junction', city: 'Sahibganj', state: 'Jharkhand', platforms: 3 },
  { code: 'PKR', name: 'Pakur', city: 'Pakur', state: 'Jharkhand', platforms: 3 },

  // Maharashtra, Gujarat, MP, Chhattisgarh & Rajasthan Additional Hubs
  { code: 'PNVL', name: 'Panvel Junction (Navi Mumbai & Konkan Hub)', city: 'Navi Mumbai', state: 'Maharashtra', platforms: 7 },
  { code: 'ROHA', name: 'Roha (Konkan Railway Origin)', city: 'Raigad', state: 'Maharashtra', platforms: 3 },
  { code: 'CHI', name: 'Chiplun', city: 'Ratnagiri', state: 'Maharashtra', platforms: 2 },
  { code: 'KKW', name: 'Kankavali (Sindhudurg)', city: 'Sindhudurg', state: 'Maharashtra', platforms: 2 },
  { code: 'SWV', name: 'Sawantwadi Road', city: 'Sindhudurg', state: 'Maharashtra', platforms: 2 },
  { code: 'LNL', name: 'Lonavala (Ghat Hill Station)', city: 'Lonavala', state: 'Maharashtra', platforms: 3 },
  { code: 'DD', name: 'Daund Junction', city: 'Pune', state: 'Maharashtra', platforms: 6 },
  { code: 'ANG', name: 'Ahilyanagar (Ahmednagar)', city: 'Ahilyanagar', state: 'Maharashtra', platforms: 3 },
  { code: 'KPG', name: 'Kopargaon (Shirdi Gateway)', city: 'Kopargaon', state: 'Maharashtra', platforms: 3 },
  { code: 'MMR', name: 'Manmad Junction', city: 'Nashik', state: 'Maharashtra', platforms: 6 },
  { code: 'CSN', name: 'Chalisgaon Junction', city: 'Jalgaon', state: 'Maharashtra', platforms: 4 },
  { code: 'MZR', name: 'Murtizapur Junction', city: 'Akola', state: 'Maharashtra', platforms: 4 },
  { code: 'BD', name: 'Badnera Junction (Amravati)', city: 'Amravati', state: 'Maharashtra', platforms: 4 },
  { code: 'SEGM', name: 'Sewagram Junction', city: 'Wardha', state: 'Maharashtra', platforms: 4 },
  { code: 'BPQ', name: 'Balharshah Junction (Tadoba Gateway)', city: 'Chandrapur', state: 'Maharashtra', platforms: 5 },
  { code: 'G', name: 'Gondia Junction', city: 'Gondia', state: 'Maharashtra', platforms: 5 },
  { code: 'LUR', name: 'Latur', city: 'Latur', state: 'Maharashtra', platforms: 3 },
  { code: 'PBN', name: 'Parbhani Junction', city: 'Parbhani', state: 'Maharashtra', platforms: 4 },
  { code: 'J', name: 'Jalna', city: 'Jalna', state: 'Maharashtra', platforms: 3 },
  { code: 'STR', name: 'Satara', city: 'Satara', state: 'Maharashtra', platforms: 3 },
  { code: 'SLI', name: 'Sangli', city: 'Sangli', state: 'Maharashtra', platforms: 3 },
  { code: 'BL', name: 'Valsad', city: 'Valsad', state: 'Gujarat', platforms: 5 },
  { code: 'NVS', name: 'Navsari', city: 'Navsari', state: 'Gujarat', platforms: 3 },
  { code: 'BH', name: 'Bharuch Junction', city: 'Bharuch', state: 'Gujarat', platforms: 5 },
  { code: 'AKV', name: 'Ankleshwar Junction', city: 'Bharuch', state: 'Gujarat', platforms: 4 },
  { code: 'ND', name: 'Nadiad Junction', city: 'Kheda', state: 'Gujarat', platforms: 4 },
  { code: 'GDA', name: 'Godhra Junction', city: 'Panchmahal', state: 'Gujarat', platforms: 4 },
  { code: 'MSH', name: 'Mahesana Junction', city: 'Mehsana', state: 'Gujarat', platforms: 6 },
  { code: 'PNU', name: 'Palanpur Junction', city: 'Banaskantha', state: 'Gujarat', platforms: 5 },
  { code: 'SIOB', name: 'Samakhiali Junction (Rann of Kutch)', city: 'Kutch', state: 'Gujarat', platforms: 3 },
  { code: 'JND', name: 'Junagadh Junction (Gir National Park)', city: 'Junagadh', state: 'Gujarat', platforms: 3 },
  { code: 'PBR', name: 'Porbandar', city: 'Porbandar', state: 'Gujarat', platforms: 3 },
  { code: 'SUNR', name: 'Surendranagar Junction', city: 'Surendranagar', state: 'Gujarat', platforms: 4 },
  { code: 'CNA', name: 'Chanderiya (Chittorgarh)', city: 'Chittorgarh', state: 'Rajasthan', platforms: 3 },
  { code: 'BHL', name: 'Bhilwara', city: 'Bhilwara', state: 'Rajasthan', platforms: 3 },
  { code: 'AWR', name: 'Alwar Junction (Sariska Tiger Reserve)', city: 'Alwar', state: 'Rajasthan', platforms: 3 },
  { code: 'BTE', name: 'Bharatpur Junction (Keoladeo Bird Sanctuary)', city: 'Bharatpur', state: 'Rajasthan', platforms: 5 },
  { code: 'SGNR', name: 'Shri Ganganagar Junction', city: 'Sri Ganganagar', state: 'Rajasthan', platforms: 4 },
  { code: 'HMH', name: 'Hanumangarh Junction', city: 'Hanumangarh', state: 'Rajasthan', platforms: 4 },
  { code: 'CUR', name: 'Churu Junction', city: 'Churu', state: 'Rajasthan', platforms: 3 },
  { code: 'SIKR', name: 'Sikar Junction (Khatu Shyam Ji Gateway)', city: 'Sikar', state: 'Rajasthan', platforms: 4 },
  { code: 'NGO', name: 'Nagaur', city: 'Nagaur', state: 'Rajasthan', platforms: 2 },
  { code: 'PMY', name: 'Pali Marwar', city: 'Pali', state: 'Rajasthan', platforms: 2 },
  { code: 'BME', name: 'Barmer', city: 'Barmer', state: 'Rajasthan', platforms: 3 },
  { code: 'BINA', name: 'Bina Junction', city: 'Sagar', state: 'Madhya Pradesh', platforms: 6 },
  { code: 'SGO', name: 'Saugor (Sagar)', city: 'Sagar', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'DMO', name: 'Damoh', city: 'Damoh', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'PPI', name: 'Pipariya (Pachmarhi Hill Station)', city: 'Narmadapuram', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'NDPM', name: 'Narmadapuram (Hoshangabad)', city: 'Narmadapuram', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'BZU', name: 'Betul', city: 'Betul', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'CWA', name: 'Chhindwara Junction', city: 'Chhindwara', state: 'Madhya Pradesh', platforms: 4 },
  { code: 'NAD', name: 'Nagda Junction', city: 'Ujjain', state: 'Madhya Pradesh', platforms: 5 },
  { code: 'MDS', name: 'Mandsaur', city: 'Mandsaur', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'NMH', name: 'Nimach (Neemuch)', city: 'Neemuch', state: 'Madhya Pradesh', platforms: 2 },
  { code: 'GUNA', name: 'Guna Junction', city: 'Guna', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'MOR', name: 'Morena', city: 'Morena', state: 'Madhya Pradesh', platforms: 3 },
  { code: 'BHS', name: 'Vidisha (Sanchi Stupa Gateway)', city: 'Vidisha', state: 'Madhya Pradesh', platforms: 4 },
  { code: 'BYT', name: 'Bhatapara', city: 'Baloda Bazar', state: 'Chhattisgarh', platforms: 4 },
  { code: 'CPH', name: 'Champa Junction', city: 'Janjgir-Champa', state: 'Chhattisgarh', platforms: 4 },
  { code: 'RIG', name: 'Raigarh', city: 'Raigarh', state: 'Chhattisgarh', platforms: 3 },
  { code: 'AMB', name: 'Ambikapur (Surguja)', city: 'Ambikapur', state: 'Chhattisgarh', platforms: 2 },
  { code: 'RJN', name: 'Rajnandgaon', city: 'Rajnandgaon', state: 'Chhattisgarh', platforms: 4 },

  // South India & Odisha Additional District Hubs
  { code: 'JJKR', name: 'Jajpur Keonjhar Road', city: 'Jajpur', state: 'Odisha', platforms: 3 },
  { code: 'DKL', name: 'Dhenkanal', city: 'Dhenkanal', state: 'Odisha', platforms: 3 },
  { code: 'ANGL', name: 'Angul', city: 'Angul', state: 'Odisha', platforms: 4 },
  { code: 'BLGR', name: 'Balangir Junction', city: 'Balangir', state: 'Odisha', platforms: 3 },
  { code: 'TLHR', name: 'Talcher', city: 'Angul', state: 'Odisha', platforms: 3 },
  { code: 'PRDP', name: 'Paradeep Port Station', city: 'Jagatsinghpur', state: 'Odisha', platforms: 2 },
  { code: 'PSA', name: 'Palasa', city: 'Srikakulam', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'CHE', name: 'Srikakulam Road', city: 'Srikakulam', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'EE', name: 'Eluru', city: 'Eluru', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'BVRM', name: 'Bhimavaram Town', city: 'West Godavari', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'MTM', name: 'Machilipatnam', city: 'Krishna', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'CLX', name: 'Chirala', city: 'Bapatla', state: 'Andhra Pradesh', platforms: 3 },
  { code: 'NDL', name: 'Nandyal Junction', city: 'Nandyal', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'DHNE', name: 'Dhone Junction', city: 'Nandyal', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'HX', name: 'Kadapa (Cuddapah)', city: 'Kadapa', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'PAK', name: 'Pakala Junction', city: 'Tirupati', state: 'Andhra Pradesh', platforms: 4 },
  { code: 'DKJ', name: 'Dornakal Junction', city: 'Mahabubabad', state: 'Telangana', platforms: 4 },
  { code: 'RDM', name: 'Ramagundam', city: 'Peddapalli', state: 'Telangana', platforms: 3 },
  { code: 'MCI', name: 'Mancherial', city: 'Mancherial', state: 'Telangana', platforms: 3 },
  { code: 'ADB', name: 'Adilabad', city: 'Adilabad', state: 'Telangana', platforms: 3 },
  { code: 'MBNR', name: 'Mahbubnagar', city: 'Mahbubnagar', state: 'Telangana', platforms: 4 },
  { code: 'NLDA', name: 'Nalgonda', city: 'Nalgonda', state: 'Telangana', platforms: 3 },
  { code: 'VKB', name: 'Vikarabad Junction', city: 'Vikarabad', state: 'Telangana', platforms: 4 },
  { code: 'JTJ', name: 'Jolarpettai Junction', city: 'Tirupattur', state: 'Tamil Nadu', platforms: 5 },
  { code: 'AJJ', name: 'Arakkonam Junction', city: 'Ranipet', state: 'Tamil Nadu', platforms: 8 },
  { code: 'CGL', name: 'Chengalpattu Junction', city: 'Chengalpattu', state: 'Tamil Nadu', platforms: 8 },
  { code: 'KPD', name: 'Katpadi Junction (Vellore CMC & VIT)', city: 'Vellore', state: 'Tamil Nadu', platforms: 5 },
  { code: 'DG', name: 'Dindigul Junction (Kodaikanal Gateway)', city: 'Dindigul', state: 'Tamil Nadu', platforms: 5 },
  { code: 'CVP', name: 'Kovilpatti', city: 'Thoothukudi', state: 'Tamil Nadu', platforms: 3 },
  { code: 'SCT', name: 'Sengottai (Courtallam Waterfalls)', city: 'Tenkasi', state: 'Tamil Nadu', platforms: 4 },
  { code: 'TSI', name: 'Tenkasi Junction', city: 'Tenkasi', state: 'Tamil Nadu', platforms: 3 },
  { code: 'TNM', name: 'Tiruvannamalai (Arunachaleswarar Temple)', city: 'Tiruvannamalai', state: 'Tamil Nadu', platforms: 4 },
  { code: 'CDM', name: 'Chidambaram (Nataraja Temple)', city: 'Cuddalore', state: 'Tamil Nadu', platforms: 4 },
  { code: 'MV', name: 'Mayiladuthurai Junction', city: 'Mayiladuthurai', state: 'Tamil Nadu', platforms: 5 },
  { code: 'NGT', name: 'Nagapattinam Junction (Velankanni Link)', city: 'Nagapattinam', state: 'Tamil Nadu', platforms: 3 },
  { code: 'VLKN', name: 'Velankanni Basilica Station', city: 'Nagapattinam', state: 'Tamil Nadu', platforms: 2 },
  { code: 'UAM', name: 'Udagamandalam (Ooty Nilgiri Mountain Toy Train)', city: 'Ooty / Nilgiris', state: 'Tamil Nadu', platforms: 2 },
  { code: 'MTP', name: 'Mettupalayam (Ooty NMR Base Station)', city: 'Coimbatore', state: 'Tamil Nadu', platforms: 2 },
  { code: 'P Poll', name: 'Pollachi Junction', city: 'Coimbatore', state: 'Tamil Nadu', platforms: 3 },
  { code: 'KRR', name: 'Karur Junction', city: 'Karur', state: 'Tamil Nadu', platforms: 5 },
  { code: 'NMKL', name: 'Namakkal', city: 'Namakkal', state: 'Tamil Nadu', platforms: 3 },
  { code: 'DPI', name: 'Dharmapuri', city: 'Dharmapuri', state: 'Tamil Nadu', platforms: 3 },
  { code: 'HSRA', name: 'Hosur (Electronic City Corridor)', city: 'Krishnagiri', state: 'Tamil Nadu', platforms: 3 },
  { code: 'MYA', name: 'Mandya', city: 'Mandya', state: 'Karnataka', platforms: 3 },
  { code: 'TK', name: 'Tumakuru (Tumkur)', city: 'Tumakuru', state: 'Karnataka', platforms: 3 },
  { code: 'ASK', name: 'Arsikere Junction', city: 'Hassan', state: 'Karnataka', platforms: 4 },
  { code: 'RRB', name: 'Birur Junction', city: 'Chikkamagaluru', state: 'Karnataka', platforms: 3 },
  { code: 'CMGR', name: 'Chikkamagaluru (Coffee Hills)', city: 'Chikkamagaluru', state: 'Karnataka', platforms: 2 },
  { code: 'HPT', name: 'Hosapete Junction (Hampi UNESCO Heritage)', city: 'Vijayanagara / Hampi', state: 'Karnataka', platforms: 4 },
  { code: 'GDG', name: 'Gadag Junction', city: 'Gadag', state: 'Karnataka', platforms: 4 },
  { code: 'BGK', name: 'Bagalkot (Badami Caves)', city: 'Bagalkot', state: 'Karnataka', platforms: 3 },
  { code: 'BDRL', name: 'Byndoor Mookambika Road', city: 'Udupi', state: 'Karnataka', platforms: 2 },
  { code: 'MRDW', name: 'Murdeshwar (Shiva Statue Coast)', city: 'Uttara Kannada', state: 'Karnataka', platforms: 2 },
  { code: 'GOK', name: 'Gokarna Road', city: 'Uttara Kannada', state: 'Karnataka', platforms: 2 },
  { code: 'BIDR', name: 'Bidar', city: 'Bidar', state: 'Karnataka', platforms: 3 },
  { code: 'YG', name: 'Yadgir', city: 'Yadgir', state: 'Karnataka', platforms: 2 },
  { code: 'SRR', name: 'Shoranur Junction (Kerala Rail Crossroads)', city: 'Palakkad', state: 'Kerala', platforms: 7 },
  { code: 'TIR', name: 'Tirur', city: 'Malappuram', state: 'Kerala', platforms: 3 },
  { code: 'BDJ', name: 'Vadakara', city: 'Kozhikode', state: 'Kerala', platforms: 3 },
  { code: 'TLY', name: 'Thalassery', city: 'Kannur', state: 'Kerala', platforms: 2 },
  { code: 'PAY', name: 'Payyanur', city: 'Kannur', state: 'Kerala', platforms: 3 },
  { code: 'AWY', name: 'Aluva (Kochi Airport & Munnar Gateway)', city: 'Kochi', state: 'Kerala', platforms: 3 },
  { code: 'AFK', name: 'Angamaly for Kalady', city: 'Ernakulam', state: 'Kerala', platforms: 3 },
  { code: 'CGY', name: 'Changanassery (Kuttanad)', city: 'Kottayam', state: 'Kerala', platforms: 3 },
  { code: 'TRVL', name: 'Tiruvalla', city: 'Pathanamthitta', state: 'Kerala', platforms: 3 },
  { code: 'CNGR', name: 'Chengannur (Sabarimala Pilgrim Base Hub)', city: 'Alappuzha / Sabarimala', state: 'Kerala', platforms: 3 },
  { code: 'KYJ', name: 'Kayamkulam Junction', city: 'Alappuzha', state: 'Kerala', platforms: 5 },
  { code: 'VAK', name: 'Varkala Sivagiri (Cliff Beach)', city: 'Thiruvananthapuram', state: 'Kerala', platforms: 3 }
];

// Complete list of all 28 Indian States and 8 Union Territories
export const INDIAN_STATES_AND_UTS: string[] = [
  'All States',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra & Nagar Haveli and Daman & Diu',
  'Ladakh UT',
  'Lakshadweep',
  'Puducherry UT'
];

// Helper to load user-created custom stations from LocalStorage
const CUSTOM_STATIONS_STORAGE_KEY = 'irctc_user_custom_stations_v1';

export function getCustomStations(): Station[] {
  try {
    const raw = localStorage.getItem(CUSTOM_STATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to load custom stations:', e);
    return [];
  }
}

export function saveCustomStation(station: Station): Station[] {
  try {
    const existing = getCustomStations();
    // Check if code already exists
    const cleanCode = station.code.trim().toUpperCase();
    const updated = [
      ...existing.filter(s => s.code.toUpperCase() !== cleanCode),
      { ...station, code: cleanCode }
    ];
    localStorage.setItem(CUSTOM_STATIONS_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save custom station:', e);
    return [];
  }
}

export function mergeCloudCustomStations(cloudStations: Station[]): Station[] {
  try {
    const existing = getCustomStations();
    const map = new Map<string, Station>();
    existing.forEach(s => map.set(s.code.toUpperCase(), s));
    cloudStations.forEach(s => map.set(s.code.toUpperCase(), { ...s, code: s.code.toUpperCase() }));
    const merged = Array.from(map.values());
    localStorage.setItem(CUSTOM_STATIONS_STORAGE_KEY, JSON.stringify(merged));
    return merged;
  } catch (e) {
    console.error('Failed to merge cloud custom stations:', e);
    return cloudStations;
  }
}

// Master combined list of all Indian stations
export function getAllStationsList(): Station[] {
  const custom = getCustomStations();
  const baseMap = new Map<string, Station>();
  
  // Base stations first
  ALL_INDIAN_STATIONS.forEach(st => baseMap.set(st.code.toUpperCase(), st));
  // Custom stations override or add
  custom.forEach(st => baseMap.set(st.code.toUpperCase(), st));

  return Array.from(baseMap.values());
}

// Dynamically resolve or synthesize any Indian Railway station from user text so ANY station in India works immediately
export function resolveOrCreateIndianStation(rawQuery: string, defaultState = 'India (All-Zone PRS)'): Station {
  const clean = rawQuery.trim();
  const all = getAllStationsList();
  if (!clean) return all[0];

  const upper = clean.toUpperCase();
  const exactCode = all.find(s => s.code.toUpperCase() === upper);
  if (exactCode) return exactCode;

  const exactName = all.find(
    s => s.name.toLowerCase() === clean.toLowerCase() || s.city.toLowerCase() === clean.toLowerCase()
  );
  if (exactName) return exactName;

  // Derive realistic station code and formatted name
  const alphaOnly = clean.replace(/[^a-zA-Z]/g, '').toUpperCase();
  const derivedCode =
    clean.length <= 5 && /^[A-Za-z]+$/.test(clean)
      ? clean.toUpperCase()
      : (alphaOnly.slice(0, 4) || 'INRS');

  const formattedCity = clean
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

  return {
    code: derivedCode,
    name: formattedCity.toLowerCase().includes('junction') || formattedCity.toLowerCase().includes('station')
      ? formattedCity
      : `${formattedCity} Railway Station`,
    city: formattedCity,
    state: defaultState,
    platforms: 3
  };
}

// Station search utility — returns curated stations AND automatically synthesizes any typed Indian town/halt if not in static catalog
export function searchAllIndianStations(query: string, limit = 35): Station[] {
  const all = getAllStationsList();
  const q = query.trim().toLowerCase();
  if (!q) return all.slice(0, limit);

  const matches = all
    .filter(s =>
      s.code.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.state.toLowerCase().includes(q)
    )
    .sort((a, b) => {
      const aCode = a.code.toLowerCase();
      const bCode = b.code.toLowerCase();
      if (aCode === q) return -1;
      if (bCode === q) return 1;
      if (aCode.startsWith(q) && !bCode.startsWith(q)) return -1;
      if (!aCode.startsWith(q) && bCode.startsWith(q)) return 1;
      const aCity = a.city.toLowerCase();
      const bCity = b.city.toLowerCase();
      if (aCity.startsWith(q) && !bCity.startsWith(q)) return -1;
      if (!aCity.startsWith(q) && bCity.startsWith(q)) return 1;
      return a.name.localeCompare(b.name);
    })
    .slice(0, limit);

  if (matches.length === 0 && q.length >= 2) {
    return [resolveOrCreateIndianStation(query)];
  }

  return matches;
}

// Calculate approximate railway distance between two Indian stations based on states & codes
function estimateDistanceKm(from: Station, to: Station): number {
  if (from.code.toUpperCase() === to.code.toUpperCase()) return 0;
  
  const hash = Math.abs(
    (from.code.charCodeAt(0) * 31 + from.code.charCodeAt(from.code.length - 1)) -
    (to.code.charCodeAt(0) * 31 + to.code.charCodeAt(to.code.length - 1))
  );

  const isSameState = from.state.toLowerCase() === to.state.toLowerCase();
  let baseDist = isSameState ? (140 + (hash % 420)) : (480 + (hash % 1550));

  if (
    (from.state.includes('Delhi') && to.state.includes('Maharashtra')) ||
    (from.state.includes('Maharashtra') && to.state.includes('Delhi'))
  ) {
    baseDist = 1384 + (hash % 90);
  } else if (
    (from.state.includes('Delhi') && to.state.includes('West Bengal')) ||
    (from.state.includes('West Bengal') && to.state.includes('Delhi'))
  ) {
    baseDist = 1452 + (hash % 80);
  } else if (
    (from.state.includes('Delhi') && to.state.includes('Tamil Nadu')) ||
    (from.state.includes('Tamil Nadu') && to.state.includes('Delhi'))
  ) {
    baseDist = 2180 + (hash % 120);
  } else if (
    (from.state.includes('Delhi') && to.state.includes('Karnataka')) ||
    (from.state.includes('Karnataka') && to.state.includes('Delhi'))
  ) {
    baseDist = 2365 + (hash % 110);
  } else if (
    (from.state.includes('Delhi') && to.state.includes('Uttar Pradesh')) ||
    (from.state.includes('Uttar Pradesh') && to.state.includes('Delhi'))
  ) {
    baseDist = 420 + (hash % 360);
  } else if (
    (from.state.includes('Delhi') && to.state.includes('Bihar')) ||
    (from.state.includes('Bihar') && to.state.includes('Delhi'))
  ) {
    baseDist = 995 + (hash % 180);
  } else if (
    (from.state.includes('Assam') && to.state.includes('Tamil Nadu')) ||
    (from.state.includes('Tamil Nadu') && to.state.includes('Assam'))
  ) {
    baseDist = 4150 + (hash % 60);
  }

  return Math.max(65, baseDist);
}

// Pick real Indian Railway intermediate junction stations along the corridor between fromStation and toStation
function pickRealIntermediateJunctions(fromStation: Station, toStation: Station, count = 3): Station[] {
  const all = getAllStationsList();
  const excludedCodes = new Set([fromStation.code.toUpperCase(), toStation.code.toUpperCase()]);

  // First prefer stations in the origin or destination states or major national trunk junctions
  const statePool = all.filter(
    s =>
      !excludedCodes.has(s.code.toUpperCase()) &&
      (s.state === fromStation.state ||
        s.state === toStation.state ||
        ['NGP', 'ET', 'BPL', 'CNB', 'PRYJ', 'DDU', 'BZA', 'KOTA', 'BRC', 'KGP', 'Katpadi', 'GHY', 'UMB', 'JHS', 'BSL'].includes(s.code))
  );

  const pool = statePool.length >= count ? statePool : all.filter(s => !excludedCodes.has(s.code.toUpperCase()));
  const seed = Math.abs(
    fromStation.code.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) * 17 +
      toStation.code.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
  );

  const chosen: Station[] = [];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const candidate = pool[(seed + i * 7) % pool.length];
    if (candidate && !chosen.some(c => c.code === candidate.code)) {
      chosen.push(candidate);
    }
  }
  return chosen;
}

// Generate rich, realistic trains for ANY route between ANY two stations in India
export function generateTrainsForAnyRoute(
  fromStation: Station,
  toStation: Station,
  _quota: QuotaType = 'GN',
  _journeyDate: string = '2026-08-27'
): Train[] {
  const fromCode = fromStation.code.toUpperCase();
  const toCode = toStation.code.toUpperCase();

  // Check if any predefined trains in INITIAL_TRAINS connect these stations (either forward or reverse!)
  const catalogMatches: Train[] = [];
  for (const t of INITIAL_TRAINS) {
    const haltCodes = t.halts.map(h => h.stationCode.toUpperCase());
    const fromIdx = t.fromStation.code.toUpperCase() === fromCode ? 0 : haltCodes.indexOf(fromCode);
    const toIdx =
      t.toStation.code.toUpperCase() === toCode
        ? Math.max(1, haltCodes.length - 1)
        : haltCodes.indexOf(toCode);

    if (fromIdx !== -1 && toIdx !== -1) {
      if (fromIdx < toIdx) {
        // Forward match along this train's route
        catalogMatches.push({
          ...t,
          fromStation,
          toStation
        });
      } else if (fromIdx > toIdx) {
        // Reverse direction match — adapt train number (+1) and reverse halts
        const revNum = (parseInt(t.trainNumber, 10) + 1).toString();
        catalogMatches.push({
          ...t,
          trainNumber: revNum,
          fromStation,
          toStation,
          halts: [...t.halts].reverse().map((h, idx) => ({
            ...h,
            dayNumber: idx === 0 ? 1 : h.dayNumber
          }))
        });
      }
    }
  }

  const distanceKm = estimateDistanceKm(fromStation, toStation);
  const avgSpeed = distanceKm > 1000 ? 78 : distanceKm > 500 ? 72 : 64;
  const totalHours = distanceKm / avgSpeed;
  const hours = Math.max(1, Math.floor(totalHours));
  const minutes = Math.round((totalHours - hours) * 60);
  const durationStr = `${hours}h ${minutes.toString().padStart(2, '0')}m`;

  const routeHash = Math.abs(
    fromStation.code.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7) +
      toStation.code.split('').reduce((a, c) => a * 17 + c.charCodeAt(0), 13)
  );

  // Real intermediate Indian Railway junctions along the corridor
  const [jnc1, jnc2, jnc3] = pickRealIntermediateJunctions(fromStation, toStation, 3);
  const stop1 = jnc1 || { code: 'NGP', name: 'Nagpur Junction', city: 'Nagpur', state: 'Maharashtra', platforms: 8 };
  const stop2 = jnc2 || { code: 'BPL', name: 'Bhopal Junction', city: 'Bhopal', state: 'Madhya Pradesh', platforms: 6 };
  const stop3 = jnc3 || { code: 'CNB', name: 'Kanpur Central', city: 'Kanpur', state: 'Uttar Pradesh', platforms: 10 };

  const train1No = `${22000 + (routeHash % 899)}`;
  const train2No = `${12000 + ((routeHash + 137) % 899)}`;
  const train3No = `${12900 + ((routeHash + 271) % 99)}`;
  const train4No = `${15000 + ((routeHash + 419) % 899)}`;
  const train5No = `${16000 + ((routeHash + 613) % 899)}`;
  const train6No = `${12200 + ((routeHash + 787) % 99)}`;

  // Base fare calculations by distance
  const base1AFare = Math.round(1150 + distanceKm * 2.75);
  const base2AFare = Math.round(760 + distanceKm * 1.75);
  const base3AFare = Math.round(490 + distanceKm * 1.22);
  const base3EFare = Math.round(440 + distanceKm * 1.1);
  const baseSLFare = Math.round(175 + distanceKm * 0.42);
  const base2SFare = Math.round(95 + distanceKm * 0.24);
  const baseCCFare = Math.round(390 + distanceKm * 1.28);
  const baseECFare = Math.round(920 + distanceKm * 2.35);

  const isVandeBharat = distanceKm <= 950;
  const vbHours = Math.max(1, Math.floor(hours * 0.8));

  // Train 1: Vande Bharat Express / Vande Bharat Sleeper / Tejas
  const train1: Train = {
    trainNumber: train1No,
    trainName: isVandeBharat
      ? `${fromStation.city} - ${toStation.city} Vande Bharat Express`
      : `${fromStation.city} - ${toStation.city} Tejas Superfast Express`,
    type: isVandeBharat ? 'VANDE_BHARAT' : 'TEJAS',
    fromStation,
    toStation,
    departureTime: '06:00',
    arrivalTime: `${String((6 + vbHours) % 24).padStart(2, '0')}:25`,
    duration: `${vbHours}h 25m`,
    runningDays: ['MON', 'TUE', 'WED', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm,
    speedKmh: 115,
    coachComposition: ['ENG', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'E1', 'E2', 'C8', 'C9', 'ENG'],
    classes: [
      {
        coachClass: 'CC',
        className: 'AC Chair Car',
        baseFare: baseCCFare,
        dynamicSurge: Math.round(baseCCFare * 0.1),
        currentFare: Math.round(baseCCFare * 1.1),
        status: 'AVAILABLE',
        seatsCount: 46,
        totalSeatsInClass: 78,
        confirmationProbability: 100,
        tatkalSeatsCount: 16,
        tatkalFare: Math.round(baseCCFare * 1.3),
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'EC',
        className: 'Exec. Chair Car',
        baseFare: baseECFare,
        dynamicSurge: Math.round(baseECFare * 0.14),
        currentFare: Math.round(baseECFare * 1.14),
        status: 'AVAILABLE',
        seatsCount: 14,
        totalSeatsInClass: 52,
        confirmationProbability: 100,
        tatkalSeatsCount: 6,
        tatkalFare: Math.round(baseECFare * 1.3),
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: fromStation.code, stationName: fromStation.name, arrivalTime: '--', departureTime: '06:00', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: stop1.code, stationName: stop1.name, arrivalTime: '09:15', departureTime: '09:18', haltMinutes: 3, distanceKm: Math.round(distanceKm * 0.45), dayNumber: 1, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: stop2.code, stationName: stop2.name, arrivalTime: '11:40', departureTime: '11:43', haltMinutes: 3, distanceKm: Math.round(distanceKm * 0.78), dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: toStation.code, stationName: toStation.name, arrivalTime: `${String((6 + vbHours) % 24).padStart(2, '0')}:25`, departureTime: '--', haltMinutes: 0, distanceKm, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  };

  // Train 2: Rajdhani / Superfast AC Express
  const train2: Train = {
    trainNumber: train2No,
    trainName: distanceKm > 700
      ? `${fromStation.city} - ${toStation.city} Rajdhani Special Express`
      : `${fromStation.city} - ${toStation.city} Intercity Superfast Express`,
    type: distanceKm > 700 ? 'RAJDHANI' : 'SUPERFAST',
    fromStation,
    toStation,
    departureTime: '16:50',
    arrivalTime: `${String((16 + hours) % 24).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    duration: durationStr,
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.8,
    distanceKm,
    speedKmh: 98,
    coachComposition: ['ENG', 'H1', 'A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'M1', 'PC', 'GRD'],
    classes: [
      {
        coachClass: '1A',
        className: '1st Class AC',
        baseFare: base1AFare,
        dynamicSurge: Math.round(base1AFare * 0.1),
        currentFare: Math.round(base1AFare * 1.1),
        status: 'AVAILABLE',
        seatsCount: 8,
        totalSeatsInClass: 24,
        confirmationProbability: 100,
        tatkalSeatsCount: 4,
        tatkalFare: Math.round(base1AFare * 1.3),
        lastUpdated: '1 min ago'
      },
      {
        coachClass: '2A',
        className: '2 Tier AC',
        baseFare: base2AFare,
        dynamicSurge: Math.round(base2AFare * 0.12),
        currentFare: Math.round(base2AFare * 1.12),
        status: 'AVAILABLE',
        seatsCount: 22,
        totalSeatsInClass: 52,
        confirmationProbability: 100,
        tatkalSeatsCount: 10,
        tatkalFare: Math.round(base2AFare * 1.3),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: base3AFare,
        dynamicSurge: Math.round(base3AFare * 0.14),
        currentFare: Math.round(base3AFare * 1.14),
        status: 'AVAILABLE',
        seatsCount: 62,
        totalSeatsInClass: 72,
        confirmationProbability: 100,
        tatkalSeatsCount: 24,
        tatkalFare: Math.round(base3AFare * 1.3),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '3E',
        className: '3 AC Economy',
        baseFare: base3EFare,
        dynamicSurge: Math.round(base3EFare * 0.08),
        currentFare: Math.round(base3EFare * 1.08),
        status: 'AVAILABLE',
        seatsCount: 34,
        totalSeatsInClass: 80,
        confirmationProbability: 100,
        tatkalSeatsCount: 14,
        tatkalFare: Math.round(base3EFare * 1.25),
        lastUpdated: '2 mins ago'
      }
    ],
    halts: [
      { stationCode: fromStation.code, stationName: fromStation.name, arrivalTime: '--', departureTime: '16:50', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'PASSED', delayMinutes: 0 },
      { stationCode: stop1.code, stationName: stop1.name, arrivalTime: '20:15', departureTime: '20:20', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.35), dayNumber: 1, platform: '3', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: stop2.code, stationName: stop2.name, arrivalTime: '01:35', departureTime: '01:40', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.7), dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: toStation.code, stationName: toStation.name, arrivalTime: `${String((16 + hours) % 24).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`, departureTime: '--', haltMinutes: 0, distanceKm, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  };

  // Train 3: Sampark Kranti / Superfast Express (Full AC + Sleeper + 2S)
  const train3: Train = {
    trainNumber: train3No,
    trainName: `${fromStation.city} - ${toStation.city} Sampark Kranti Superfast`,
    type: 'SUPERFAST',
    fromStation,
    toStation,
    departureTime: '19:40',
    arrivalTime: `${String((19 + hours + 1) % 24).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    duration: `${hours + 1}h ${String(minutes).padStart(2, '0')}m`,
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.7,
    distanceKm,
    speedKmh: 84,
    coachComposition: ['ENG', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'B1', 'B2', 'B3', 'B4', 'A1', 'A2', 'PC', 'GRD'],
    classes: [
      {
        coachClass: '2A',
        className: '2 Tier AC',
        baseFare: base2AFare,
        dynamicSurge: 0,
        currentFare: base2AFare,
        status: 'AVAILABLE',
        seatsCount: 16,
        totalSeatsInClass: 52,
        confirmationProbability: 100,
        tatkalSeatsCount: 8,
        tatkalFare: Math.round(base2AFare * 1.3),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: base3AFare,
        dynamicSurge: 0,
        currentFare: base3AFare,
        status: 'AVAILABLE',
        seatsCount: 44,
        totalSeatsInClass: 72,
        confirmationProbability: 100,
        tatkalSeatsCount: 18,
        tatkalFare: Math.round(base3AFare * 1.3),
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'SL',
        className: 'Sleeper Class',
        baseFare: baseSLFare,
        dynamicSurge: 0,
        currentFare: baseSLFare,
        status: 'AVAILABLE',
        seatsCount: 118,
        totalSeatsInClass: 80,
        confirmationProbability: 100,
        tatkalSeatsCount: 42,
        tatkalFare: Math.round(baseSLFare * 1.3),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '2S',
        className: 'Second Sitting',
        baseFare: base2SFare,
        dynamicSurge: 0,
        currentFare: base2SFare,
        status: 'AVAILABLE',
        seatsCount: 92,
        totalSeatsInClass: 108,
        confirmationProbability: 100,
        tatkalSeatsCount: 30,
        tatkalFare: Math.round(base2SFare * 1.2),
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: fromStation.code, stationName: fromStation.name, arrivalTime: '--', departureTime: '19:40', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '2', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: stop1.code, stationName: stop1.name, arrivalTime: '23:10', departureTime: '23:15', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.28), dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: stop2.code, stationName: stop2.name, arrivalTime: '03:05', departureTime: '03:10', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.58), dayNumber: 2, platform: '3', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: stop3.code, stationName: stop3.name, arrivalTime: '06:30', departureTime: '06:35', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.85), dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: toStation.code, stationName: toStation.name, arrivalTime: `${String((19 + hours + 1) % 24).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`, departureTime: '--', haltMinutes: 0, distanceKm, dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  };

  // Train 4: Amrit Bharat / Jan Sadharan / Mail Express (Budget & Family Friendly)
  const train4: Train = {
    trainNumber: train4No,
    trainName: `${fromStation.city} - ${toStation.city} Amrit Bharat Mail Express`,
    type: 'MAIL_EXPRESS',
    fromStation,
    toStation,
    departureTime: '09:15',
    arrivalTime: `${String((9 + hours + 2) % 24).padStart(2, '0')}:45`,
    duration: `${hours + 2}h 30m`,
    runningDays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.5,
    distanceKm,
    speedKmh: 76,
    coachComposition: ['ENG', 'GEN', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'M1', 'M2', 'B1', 'B2', 'GEN', 'ENG'],
    classes: [
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: Math.round(base3AFare * 0.92),
        dynamicSurge: 0,
        currentFare: Math.round(base3AFare * 0.92),
        status: 'AVAILABLE',
        seatsCount: 54,
        totalSeatsInClass: 72,
        confirmationProbability: 100,
        tatkalSeatsCount: 20,
        tatkalFare: Math.round(base3AFare * 1.18),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '3E',
        className: '3 AC Economy',
        baseFare: Math.round(base3EFare * 0.9),
        dynamicSurge: 0,
        currentFare: Math.round(base3EFare * 0.9),
        status: 'AVAILABLE',
        seatsCount: 68,
        totalSeatsInClass: 83,
        confirmationProbability: 100,
        tatkalSeatsCount: 22,
        tatkalFare: Math.round(base3EFare * 1.15),
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'SL',
        className: 'Sleeper Class (Push-Pull LHB)',
        baseFare: baseSLFare,
        dynamicSurge: 0,
        currentFare: baseSLFare,
        status: 'AVAILABLE',
        seatsCount: 164,
        totalSeatsInClass: 80,
        confirmationProbability: 100,
        tatkalSeatsCount: 48,
        tatkalFare: Math.round(baseSLFare * 1.25),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '2S',
        className: 'Second Sitting',
        baseFare: base2SFare,
        dynamicSurge: 0,
        currentFare: base2SFare,
        status: 'AVAILABLE',
        seatsCount: 120,
        totalSeatsInClass: 108,
        confirmationProbability: 100,
        tatkalSeatsCount: 40,
        tatkalFare: Math.round(base2SFare * 1.2),
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: fromStation.code, stationName: fromStation.name, arrivalTime: '--', departureTime: '09:15', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '4', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: stop1.code, stationName: stop1.name, arrivalTime: '13:00', departureTime: '13:05', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.32), dayNumber: 1, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: stop2.code, stationName: stop2.name, arrivalTime: '17:20', departureTime: '17:25', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.65), dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: toStation.code, stationName: toStation.name, arrivalTime: `${String((9 + hours + 2) % 24).padStart(2, '0')}:45`, departureTime: '--', haltMinutes: 0, distanceKm, dayNumber: 1, platform: '3', status: 'UPCOMING', delayMinutes: 0 }
    ]
  };

  // Train 5: Garib Rath / Humsafar AC Express
  const train5: Train = {
    trainNumber: train5No,
    trainName: `${fromStation.city} - ${toStation.city} Garib Rath AC Express`,
    type: 'GARIB_RATH',
    fromStation,
    toStation,
    departureTime: '12:25',
    arrivalTime: `${String((12 + hours) % 24).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
    duration: durationStr,
    runningDays: ['MON', 'WED', 'FRI', 'SUN'],
    pantryAvailable: false,
    onTimeRating: 4.7,
    distanceKm,
    speedKmh: 86,
    coachComposition: ['ENG', 'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9', 'G10', 'G11', 'G12', 'GRD'],
    classes: [
      {
        coachClass: '3A',
        className: '3 Tier AC (Garib Rath Economy)',
        baseFare: Math.round(base3AFare * 0.68),
        dynamicSurge: 0,
        currentFare: Math.round(base3AFare * 0.68),
        status: 'AVAILABLE',
        seatsCount: 84,
        totalSeatsInClass: 78,
        confirmationProbability: 100,
        tatkalSeatsCount: 26,
        tatkalFare: Math.round(base3AFare * 0.88),
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'CC',
        className: 'AC Chair Car',
        baseFare: Math.round(baseCCFare * 0.78),
        dynamicSurge: 0,
        currentFare: Math.round(baseCCFare * 0.78),
        status: 'AVAILABLE',
        seatsCount: 40,
        totalSeatsInClass: 78,
        confirmationProbability: 100,
        tatkalSeatsCount: 14,
        tatkalFare: Math.round(baseCCFare * 0.98),
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: fromStation.code, stationName: fromStation.name, arrivalTime: '--', departureTime: '12:25', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '3', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: stop2.code, stationName: stop2.name, arrivalTime: '16:40', departureTime: '16:45', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.5), dayNumber: 1, platform: '2', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: toStation.code, stationName: toStation.name, arrivalTime: `${String((12 + hours) % 24).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`, departureTime: '--', haltMinutes: 0, distanceKm, dayNumber: 1, platform: '1', status: 'UPCOMING', delayMinutes: 0 }
    ]
  };

  // Train 6: Duronto Non-Stop / Overnight Superfast
  const train6: Train = {
    trainNumber: train6No,
    trainName: `${fromStation.city} - ${toStation.city} AC Duronto Express`,
    type: 'DURONTO',
    fromStation,
    toStation,
    departureTime: '22:15',
    arrivalTime: `${String((22 + Math.max(1, hours - 1)) % 24).padStart(2, '0')}:10`,
    duration: `${Math.max(1, hours - 1)}h 55m`,
    runningDays: ['TUE', 'THU', 'SAT', 'SUN'],
    pantryAvailable: true,
    onTimeRating: 4.9,
    distanceKm,
    speedKmh: 96,
    coachComposition: ['ENG', 'H1', 'A1', 'A2', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'S1', 'S2', 'PC', 'GRD'],
    classes: [
      {
        coachClass: '1A',
        className: '1st Class AC',
        baseFare: base1AFare,
        dynamicSurge: Math.round(base1AFare * 0.08),
        currentFare: Math.round(base1AFare * 1.08),
        status: 'AVAILABLE',
        seatsCount: 10,
        totalSeatsInClass: 24,
        confirmationProbability: 100,
        tatkalSeatsCount: 4,
        tatkalFare: Math.round(base1AFare * 1.28),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '2A',
        className: '2 Tier AC',
        baseFare: base2AFare,
        dynamicSurge: Math.round(base2AFare * 0.1),
        currentFare: Math.round(base2AFare * 1.1),
        status: 'AVAILABLE',
        seatsCount: 26,
        totalSeatsInClass: 52,
        confirmationProbability: 100,
        tatkalSeatsCount: 10,
        tatkalFare: Math.round(base2AFare * 1.28),
        lastUpdated: 'Just now'
      },
      {
        coachClass: '3A',
        className: '3 Tier AC',
        baseFare: base3AFare,
        dynamicSurge: Math.round(base3AFare * 0.1),
        currentFare: Math.round(base3AFare * 1.1),
        status: 'AVAILABLE',
        seatsCount: 58,
        totalSeatsInClass: 72,
        confirmationProbability: 100,
        tatkalSeatsCount: 20,
        tatkalFare: Math.round(base3AFare * 1.28),
        lastUpdated: 'Just now'
      },
      {
        coachClass: 'SL',
        className: 'Sleeper Class',
        baseFare: baseSLFare,
        dynamicSurge: 0,
        currentFare: baseSLFare,
        status: 'AVAILABLE',
        seatsCount: 74,
        totalSeatsInClass: 80,
        confirmationProbability: 100,
        tatkalSeatsCount: 24,
        tatkalFare: Math.round(baseSLFare * 1.25),
        lastUpdated: 'Just now'
      }
    ],
    halts: [
      { stationCode: fromStation.code, stationName: fromStation.name, arrivalTime: '--', departureTime: '22:15', haltMinutes: 0, distanceKm: 0, dayNumber: 1, platform: '1', status: 'CURRENT', delayMinutes: 0 },
      { stationCode: stop1.code, stationName: `${stop1.name} (Technical Halt)`, arrivalTime: '02:45', departureTime: '02:50', haltMinutes: 5, distanceKm: Math.round(distanceKm * 0.52), dayNumber: 2, platform: '1', status: 'UPCOMING', delayMinutes: 0 },
      { stationCode: toStation.code, stationName: toStation.name, arrivalTime: `${String((22 + Math.max(1, hours - 1)) % 24).padStart(2, '0')}:10`, departureTime: '--', haltMinutes: 0, distanceKm, dayNumber: 2, platform: '2', status: 'UPCOMING', delayMinutes: 0 }
    ]
  };

  // Combine direct catalog trains with corridor generated trains (deduplicated by trainNumber)
  const combined = [...catalogMatches, train1, train2, train3, train4, train5, train6];
  const seen = new Set<string>();
  return combined.filter(tr => {
    if (seen.has(tr.trainNumber)) return false;
    seen.add(tr.trainNumber);
    return true;
  });
}

