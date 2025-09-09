import smtplib
import time
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.application import MIMEApplication
from email.utils import formataddr

# Sender and recipients
sender_email = "azamabdulrahman930@gmail.com"
sender_password = "qbff xqnw ymfl zfod"  # For Gmail, use App Password (not your real password)
recipients = people = [
    # {"name": "Abdul Rahman Azam", "email": "k230061@nu.edu.pk"},
    # {"name": "Haseeb Jahangir", "email": "haseebpakistan9@gmail.com"},
    # {"name": "Bushra Ansar", "email": "bushraansar2004@gmail.com"},
    # {"name": "Irfan Khalid", "email": "i232092@isb.nu.edu.pk"},
    # {"name": "Muhammad Irfan", "email": "dairfankhan382@gmail.com"},
    {"name": "Ali Aamir Khan", "email": "aliaamir7724@gmail.com"},
    {"name": "Hamza Javaid", "email": "javaidhamza83@gmail.com"},
    {"name": "Maryam Mustafa", "email": "k232046@nu.edu.pk"},
    {"name": "Ahmed Raza", "email": "ahmedraza312682@gmail.com"},
    {"name": "Hira Iftikhar", "email": "iftikharhira947@gmail.com"},
    {"name": "Muhammad Feras Malik", "email": "feras.malik20@gmail.com"},
    {"name": "Mahnam Fatima", "email": "mahnamfatimakhan@gmail.com"},
    {"name": "Syed Usman Hassan", "email": "k240567@nu.edu.pk"},
    {"name": "Muhammad Usman Subhani", "email": "muhammadusmansubhani12@gmail.com"},
    {"name": "Suhail Ahmed", "email": "sa8876899@gmail.com"},
    {"name": "Muhammad Anas", "email": "sheikhanastauseef@gmail.com"},
    {"name": "Mahnoor Hussain", "email": "k230535@nu.edu.pk"},
    {"name": "Mustafa Ahmed Siddiqui", "email": "mustafasiddiquiahmed.2005@gmail.com"},
    {"name": "Asfand Ahmed", "email": "k230698@nu.edu.pk"},
    {"name": "Kinza Afzal", "email": "kinzaafzal07122004@gmail.com"},
    {"name": "Hassan Mustafa", "email": "hassan53mustafa@gmail.com"},
    {"name": "Muhammad Zohaib Raza", "email": "zohaibrajput215@gmail.com"},
    {"name": "Ahsan Faizan", "email": "ahsan.28122004@gmail.com"},
    {"name": "Daniyal Salman", "email": "daniyalsalman9875@gmail.com"},
    {"name": "Syed Ibad Asim", "email": "10dsyedibadasim@gmail.com"},
    {"name": "Hassaan Ahmed", "email": "hassaanahmed574@gmail.com"},
    {"name": "Shahmir Ahmed Khan", "email": "shahmirahmedkhan84@gmail.com"},
    {"name": "Syed Muhammed Ahmed", "email": "syedmuhammedahmed71@gmail.com"},
    {"name": "Muhammad Areeb", "email": "areebsohail678@gmail.com"},
    {"name": "Israr Ahmed Soomro", "email": "soomroisrar60@gmail.com"},
    {"name": "Afshal Liaquat", "email": "k242558@nu.edu.pk"},
    {"name": "Uhammad Musaddiq Arbi", "email": "musaddiqarbi@gmail.com"},
    {"name": "Aiman Nadeem Khan", "email": "aimannadeem701@gmail.com"},
    {"name": "Hamadullah", "email": "k230723@nu.edu.pk"},
    {"name": "Abubakar Bin Hassan", "email": "abubakarhassan0707@gmail.com"},
    {"name": "Sanjna", "email": "sanjnaaylani@gmail.com"},
    {"name": "Mufeez Hanif", "email": "k230800@nu.edu.pk"},
    {"name": "Sidhart Sami", "email": "sidhart.samir.punjabi@gmail.com"},
    {"name": "Ali Sharjeel", "email": "alisharjeelofficial@gmail.com"},
    {"name": "Muhammad Taaha", "email": "k230548@nu.edu.pk"}
]


# Email content
subject = "ML Toppers - Certificate of Completion"

# Certificate folder path
certificate_folder = r"C:\Users\azama\VS Code\Python\certificates"

# Connect to Gmail SMTP server
try:
    server = smtplib.SMTP("smtp.gmail.com", 587)
    server.starttls()  # Secure connection
    server.login(sender_email, sender_password)
    
    # Send individual emails to each recipient
    for recipient in recipients:
        # Personalized signature for each recipient
        body = f"""Dear {recipient['name']},

        🎉 Congratulations on successfully completing the 𝐈𝐧𝐭𝐫𝐨𝐝𝐮𝐜𝐭𝐢𝐨𝐧 𝐭𝐨 𝐌𝐚𝐜𝐡𝐢𝐧𝐞 𝐋𝐞𝐚𝐫𝐧𝐢𝐧𝐠 course!  
        We are delighted to recognize your effort and commitment. Attached is your official certificate as a token of appreciation for your hard work.

        This achievement marks the beginning of your exciting journey into the world of Machine Learning, and we encourage you to continue exploring and building on these skills.

        --
        Best regards,  
        Abdul Rahman Azam  
        Founder – ML Toppers | FAST University
        """

        
        # Create a new message for each recipient
        msg = MIMEMultipart()
        msg["From"] = formataddr(("Abdul Rahman Azam", sender_email))
        msg["To"] = formataddr((recipient['name'], recipient['email']))
        msg["Subject"] = subject
        msg.attach(MIMEText(body, "plain"))
        
        # Find and attach certificate for this recipient
        certificate_found = False
        for file in os.listdir(certificate_folder):
            # Check for the specific naming pattern: ML_Certificate_XX_Recipient Name.pdf
            if file.endswith(".pdf") and file.startswith("ML_Certificate_") and recipient['name'].replace(" ", "_") in file:
                certificate_path = os.path.join(certificate_folder, file)
                with open(certificate_path, "rb") as certificate:
                    attachment = MIMEApplication(certificate.read(), _subtype="pdf")
                    attachment.add_header('Content-Disposition', 'attachment', filename=file)
                    msg.attach(attachment)
                    certificate_found = True
                    print(f"Certificate attached: {file}")
                    break
        
        # Only send email if certificate was found
        if certificate_found:
            # Send the email to this recipient
            server.sendmail(sender_email, recipient['email'], msg.as_string())
            print(f"✅ Email sent successfully to {recipient['name']}!")
            
                # Add a delay of 2 seconds before processing the next recipient
            time.sleep(2)
        else:
            print(f"⚠️ No certificate found for {recipient['name']} - Email not sent")
    
    server.quit()
    print("✅ All emails sent successfully!")
except Exception as e:
    print("❌ Error:", e)