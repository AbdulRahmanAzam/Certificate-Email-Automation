import { useState, useRef } from 'react'
import './App.css'
import Certificate from './components/Certificate'
import { defaultStudents, loadStudentsFromFile } from './utils/studentLoader'

function App() {
  const [allStudents, setAllStudents] = useState(defaultStudents);
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const fileInputRef = useRef(null);
  
  const handleNext = () => {
    setCurrentStudentIndex((prevIndex) => 
      prevIndex < allStudents.length - 1 ? prevIndex + 1 : prevIndex
    );
  };
  
  const handlePrev = () => {
    setCurrentStudentIndex((prevIndex) => 
      prevIndex > 0 ? prevIndex - 1 : prevIndex
    );
  };
  
  // Function to handle CSV file upload
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'text/csv') {
      try {
        const students = await loadStudentsFromFile(file);
        setAllStudents(students);
        setCurrentStudentIndex(0);
        alert(`Successfully loaded ${students.length} students from CSV file!`);
      } catch (error) {
        alert('Error loading CSV file. Please check the format.');
        console.error(error);
      }
    } else {
      alert('Please select a valid CSV file.');
    }
  };
  
  // Function to generate and download a single certificate as PDF
  const generateSingleCertificate = async (studentName) => {
    return new Promise((resolve) => {
      // Create a temporary certificate element
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '-9999px';
      document.body.appendChild(tempDiv);
      
      // Import React and render certificate
      import('react-dom/client').then(({ createRoot }) => {
        import('react').then((React) => {
          const root = createRoot(tempDiv);
          
          // Create certificate element
          const certificateElement = React.createElement(Certificate, {
            studentName: studentName
          });
          
          root.render(certificateElement);
          
          // Wait for rendering and then capture
          setTimeout(() => {
            const certificateDiv = tempDiv.querySelector('#certificate-to-print');
            
            if (certificateDiv) {
              // Use html2canvas to capture the certificate
              import('html2canvas').then((html2canvas) => {
                html2canvas.default(certificateDiv, {
                  scale: 3,
                  useCORS: true,
                  allowTaint: true,
                  backgroundColor: '#ffffff',
                  width: certificateDiv.scrollWidth,
                  height: certificateDiv.scrollHeight
                }).then(canvas => {
                  // Import jsPDF and create PDF with clickable links
                  import('jspdf').then((jsPDF) => {
                    // A4 landscape dimensions in mm (297 x 210)
                    const pdf = new jsPDF.default({
                      orientation: 'landscape',
                      unit: 'mm',
                      format: 'a4'
                    });
                    
                    // Calculate dimensions to fit A4 landscape
                    const imgWidth = 297; // A4 width in mm
                    const imgHeight = (canvas.height * imgWidth) / canvas.width;
                    
                    // Add the image to PDF with compression
                    const imgData = canvas.toDataURL('image/jpeg', 0.8); // Use JPEG with 70% quality
                    pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
                    
                    // Add clickable links for founders (approximate positions)
                    // LinkedIn URLs
                    const linkedInProfiles = {
                      'Ali Sharjeel': 'https://www.linkedin.com/in/ali-sharjeel-6317b5123/',
                      'Abdul Rahman Azam': 'https://www.linkedin.com/in/abdulrahmanazam/',
                      'Sidhart Sami': 'https://www.linkedin.com/in/sidhart-sami/'
                    };
                    
                    // Add clickable areas for founder names (positions are approximate)
                    // Ali Sharjeel (left signature)
                    pdf.link(30, 160, 70, 20, { url: linkedInProfiles['Ali Sharjeel'] });
                    
                    // Abdul Rahman Azam (center signature)
                    pdf.link(113, 160, 70, 20, { url: linkedInProfiles['Abdul Rahman Azam'] });
                    
                    // Sidhart Sami (right signature)
                    pdf.link(197, 160, 70, 20, { url: linkedInProfiles['Sidhart Sami'] });
                    
                    // Create filename with better formatting
                    const sanitizedName = studentName.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_');
                    const fileName = `ML_Certificate_${sanitizedName}.pdf`;
                    
                    // Save the PDF
                    pdf.save(fileName);
                    
                    // Cleanup
                    document.body.removeChild(tempDiv);
                    resolve();
                  }).catch(error => {
                    console.error('Error creating PDF:', error);
                    document.body.removeChild(tempDiv);
                    resolve();
                  });
                }).catch(error => {
                  console.error('Error capturing certificate:', error);
                  document.body.removeChild(tempDiv);
                  resolve();
                });
              });
            } else {
              document.body.removeChild(tempDiv);
              resolve();
            }
          }, 1000);
        });
      });
    });
  };
  
  // Function to generate all certificates
  const generateAllCertificates = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    try {
      for (let i = 0; i < allStudents.length; i++) {
        await generateSingleCertificate(allStudents[i], i);
        setGenerationProgress(((i + 1) / allStudents.length) * 100);
        
        // Small delay between generations to prevent browser overload
        await new Promise(resolve => setTimeout(resolve, 500));
      }
      
      alert(`Successfully generated ${allStudents.length} certificates!`);
    } catch (error) {
      console.error('Error generating certificates:', error);
      alert('Error occurred while generating certificates. Please try again.');
    } finally {
      setIsGenerating(false);
      setGenerationProgress(0);
    }
  };
  
  return (
    <div className="app-container">
      <div className="file-upload-section" style={{ margin: '20px', textAlign: 'center' }}>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          style={{
            padding: '10px 20px',
            backgroundColor: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          📁 Load Students from CSV
        </button>
        <span style={{ fontSize: '14px', color: '#6c757d' }}>
          Current: {allStudents.length} students loaded
        </span>
      </div>
      
      <div className="navigation-controls">
        <button 
          onClick={handlePrev}
          disabled={currentStudentIndex === 0 || isGenerating}
          className="nav-button"
        >
          Previous Student
        </button>
        <div className="student-counter">
          Student {currentStudentIndex + 1} of {allStudents.length}
        </div>
        <button 
          onClick={handleNext}
          disabled={currentStudentIndex === allStudents.length - 1 || isGenerating}
          className="nav-button"
        >
          Next Student
        </button>
      </div>
      
      <div className="bulk-generation-controls">
        <button 
          onClick={generateAllCertificates}
          disabled={isGenerating}
          className="bulk-generate-button"
          style={{
            padding: '15px 30px',
            fontSize: '16px',
            backgroundColor: isGenerating ? '#6c757d' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isGenerating ? 'not-allowed' : 'pointer',
            margin: '20px'
          }}
        >
          {isGenerating ? `Generating... ${Math.round(generationProgress)}%` : `🎓 Generate All ${allStudents.length} Certificates`}
        </button>
        
        {isGenerating && (
          <div className="progress-bar" style={{
            width: '300px',
            height: '20px',
            backgroundColor: '#e9ecef',
            borderRadius: '10px',
            overflow: 'hidden',
            margin: '0 auto'
          }}>
            <div 
              className="progress-fill"
              style={{
                width: `${generationProgress}%`,
                height: '100%',
                backgroundColor: '#28a745',
                transition: 'width 0.3s ease'
              }}
            ></div>
          </div>
        )}
        
        <div style={{ margin: '10px', fontSize: '14px', color: '#6c757d' }}>
          💡 Tip: Certificates will be downloaded as PDF files with clickable LinkedIn links
        </div>
      </div>
      
      <Certificate studentName={allStudents[currentStudentIndex]} />
    </div>
  )
}

export default App
