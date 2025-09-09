// Utility to load student names from various sources

// Function to parse CSV text into array of student names
export const parseCSV = (csvText) => {
  const lines = csvText.split('\n');
  const students = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line) {
      // Handle CSV with multiple columns - assumes name is in first column
      const columns = line.split(',');
      const name = columns[0].replace(/"/g, '').trim();
      if (name && name !== 'Name' && name !== 'Student Name') { // Skip headers
        students.push(name);
      }
    }
  }
  
  return students;
};

// Function to load students from a local CSV file
export const loadStudentsFromFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const csvText = e.target.result;
        const students = parseCSV(csvText);
        resolve(students);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};

// Sample student list (replace with your actual list)
export const defaultStudents = [
    "Aqib Owais"
//   "Abdul Rahman Azam",
//   "Haseeb Jahangir",
//   "Bushra Ansar",
//   "Irfan Khalid",
//   "Muhammad Irfan",
//   "Ali Aamir Khan",
//   "Hamza Javaid",
//   "Maryam Mustafa",
//   "Ahmed Raza",
//   "Hira Iftikhar",
//   "Muhammad Feras Malik",
//   "Mahnam Fatima",
//   "Syed Usman Hassan",
//   "Muhammad Usman Subhani",
//   "Suhail Ahmed",
//   "Muhammad Anas",
//   "Mahnoor Hussain",
//   "Mustafa Ahmed Siddiqui",
//   "Asfand Ahmed",
//   "Kinza Afzal",
//   "Hassan Mustafa",
//   "Muhammad Zohaib Raza",
//   "Ahsan Faizan",
//   "Daniyal Salman",
//   "Syed Ibad Asim",
//   "Hassaan Ahmed",
//   "Shahmir Ahmed Khan",
//   "Syed Muhammed Ahmed",
//   "Muhammad Areeb",
//   "Israr Ahmed Soomro",
//   "Afshal Liaquat",
//   "Uhammad Musaddiq Arbi",
//   "Aiman Nadeem Khan",
//   "Hamadullah",
//   "Abubakar Bin Hassan",
//   "Sanjna",
//   "Mufeez Hanif",
//   "Sidhart Sami",
//   "Ali Sharjeel",
//   "Muhammad Taaha"
];
