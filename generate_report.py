import sys
import os

try:
    import docx
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "python-docx"])
    import docx

from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, ns

def create_element(name):
    return OxmlElement(name)

def create_attribute(element, name, value):
    element.set(ns.qn(name), value)

def add_page_number(run):
    fldChar1 = create_element('w:fldChar')
    create_attribute(fldChar1, 'w:fldCharType', 'begin')

    instrText = create_element('w:instrText')
    create_attribute(instrText, 'xml:space', 'preserve')
    instrText.text = "PAGE"

    fldChar2 = create_element('w:fldChar')
    create_attribute(fldChar2, 'w:fldCharType', 'separate')

    fldChar3 = create_element('w:fldChar')
    create_attribute(fldChar3, 'w:fldCharType', 'end')

    run._r.append(fldChar1)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)

doc = docx.Document()

# Set Margins
for section in doc.sections:
    section.top_margin = Inches(1.5)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1.5)
    section.right_margin = Inches(1)

styles = doc.styles

# Body Text (Calibri, 11, Justified, 1.5 line spacing, 1 empty space after paragraph)
body_style = styles['Normal']
body_style.font.name = 'Calibri'
body_style.font.size = Pt(11)
body_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
body_style.paragraph_format.line_spacing = 1.5
body_style.paragraph_format.space_after = Pt(16.5)

# Chapter Title (Arial Rounded MT Bold, 16, Center)
chapter_title_style = styles.add_style('ChapterTitle', docx.enum.style.WD_STYLE_TYPE.PARAGRAPH)
chapter_title_style.font.name = 'Arial Rounded MT Bold'
chapter_title_style.font.size = Pt(16)
chapter_title_style.font.bold = True
chapter_title_style.paragraph_format.space_after = Pt(24)
chapter_title_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER

# Main Heading (Calibri Bold, 12)
main_heading_style = styles.add_style('MainHeading', docx.enum.style.WD_STYLE_TYPE.PARAGRAPH)
main_heading_style.font.name = 'Calibri'
main_heading_style.font.size = Pt(12)
main_heading_style.font.bold = True
main_heading_style.paragraph_format.space_before = Pt(12)
main_heading_style.paragraph_format.space_after = Pt(12)

# Sub Heading (Calibri Bold, 11)
sub_heading_style = styles.add_style('SubHeading', docx.enum.style.WD_STYLE_TYPE.PARAGRAPH)
sub_heading_style.font.name = 'Calibri'
sub_heading_style.font.size = Pt(11)
sub_heading_style.font.bold = True
sub_heading_style.paragraph_format.space_before = Pt(11)
sub_heading_style.paragraph_format.space_after = Pt(11)

# Header & Footer setup
section = doc.sections[0]
header = section.header
footer = section.footer

# Header: TOP-LEFT: Internship ID | TOP-RIGHT: Chapter Heading
header_p = header.paragraphs[0]
from docx.enum.text import WD_TAB_ALIGNMENT
tab_stops_header = header_p.paragraph_format.tab_stops
tab_stops_header.add_tab_stop(Inches(5.5), WD_TAB_ALIGNMENT.RIGHT)
header_p.text = "[Your Internship ID]\tFOOD DELIVERY APP"
header_p.style.font.name = 'Calibri'
header_p.style.font.size = Pt(10)

# Footer: BOTTOM-LEFT: Parul University | BOTTOM-CENTER: Page number | BOTTOM-RIGHT: College Name
footer_p = footer.paragraphs[0]
tab_stops_footer = footer_p.paragraph_format.tab_stops
tab_stops_footer.add_tab_stop(Inches(2.75), WD_TAB_ALIGNMENT.CENTER)
tab_stops_footer.add_tab_stop(Inches(5.5), WD_TAB_ALIGNMENT.RIGHT)
footer_p.style.font.name = 'Calibri'
footer_p.style.font.size = Pt(10)

r1 = footer_p.add_run("Parul University\tPage ")
r2 = footer_p.add_run()
add_page_number(r2)
r3 = footer_p.add_run("\tPARUL UNIVERSITY")

def add_chapter(title, num):
    doc.add_page_break()
    doc.add_paragraph(f"CHAPTER {num}", style='ChapterTitle')
    doc.add_paragraph(title.upper(), style='ChapterTitle')

def add_main_heading(text, num):
    doc.add_paragraph(f"{num} {text}", style='MainHeading')

def add_sub_heading(text, num):
    doc.add_paragraph(f"{num} {text}", style='SubHeading')

def add_body(text):
    doc.add_paragraph(text, style='Normal')

# Initial Pages
doc.add_paragraph("PROJECT REPORT", style='ChapterTitle')
doc.add_paragraph("FOOD DELIVERY APP", style='ChapterTitle')
doc.add_paragraph("PARUL UNIVERSITY", style='MainHeading').alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.add_paragraph("ARZON GLOBAL", style='MainHeading').alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.add_paragraph("Developed as part of Internship", style='Normal').alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_page_break()
doc.add_paragraph("ABSTRACT", style='ChapterTitle')
add_body("The Food Delivery App is a comprehensive web-based platform designed to provide a seamless food ordering experience akin to popular services like Zomato and Swiggy. Developed during an internship at Arzon Global, the project leverages modern web technologies including Next.js, React, and Vanilla CSS to deliver a premium, highly responsive user interface. Key features include a robust food item list with an integrated search bar, dynamic shopping cart management, and a simulated payment process. The primary objective is to build a scalable and user-centric application that bridges the gap between consumers and food vendors, emphasizing performance, aesthetics, and ease of use. This report details the software development lifecycle of the project, including requirements analysis, system design, implementation, and testing phases. The resulting application demonstrates a successful integration of modern frontend frameworks with state management to create a functional and visually appealing digital product.")

# Chapter 1
add_chapter("INTRODUCTION", 1)
add_main_heading("Overview", "1.1")
add_body("In recent years, the food delivery industry has experienced exponential growth, driven by technological advancements and shifting consumer preferences towards convenience. The Food Delivery App developed during this internship aims to encapsulate the core functionalities of industry-leading applications, providing an intuitive interface for users to browse, select, and order food items effortlessly.")
add_body("This project was undertaken at Arzon Global as part of the internship curriculum at Parul University. It serves as a practical application of theoretical concepts in web development, specifically utilizing the Next.js framework to build a responsive, single-page application (SPA).")

add_main_heading("Objective", "1.2")
add_body("The primary objectives of this project are:")
add_body("- To design and implement a premium, mobile-responsive web application for food delivery.")
add_body("- To incorporate essential features such as a searchable food menu, an interactive shopping cart, and a streamlined checkout process.")
add_body("- To utilize modern web development practices, focusing on performance, SEO optimization, and a dynamic user experience using micro-animations and aesthetic design principles.")
add_body("- To gain practical experience in software engineering methodologies within a corporate environment at Arzon Global.")

add_main_heading("Problem Statement", "1.3")
add_body("With the rapidly increasing demand for online food ordering, many existing solutions struggle with either complex user interfaces, poor performance, or generic designs that fail to engage users. A solution is required that balances robust functionality—such as real-time search, cart state management, and seamless navigation—with a visually striking, premium design that enhances the overall user experience.")

add_main_heading("Scope of the Project", "1.4")
add_body("The scope of this project encompasses the frontend development of the Food Delivery App. This includes the creation of a user-friendly interface with Next.js and React, styling with Vanilla CSS to ensure maximum flexibility and aesthetic appeal without reliance on generic frameworks. The project simulates backend interactions, such as payment gateways and database queries, to focus on mastering frontend state management, component architecture, and UI/UX design.")

add_main_heading("Company Profile", "1.5")
add_body("Arzon Global is a dynamic technology firm specializing in innovative digital solutions. During the internship, Arzon Global provided the necessary resources, mentorship, and a professional environment to facilitate the development of the Food Delivery App. The company focuses on building scalable applications and fostering emerging talent in the tech sector.")

# Chapter 2
add_chapter("LITERATURE REVIEW", 2)
add_main_heading("Existing Systems", "2.1")
add_body("Current market leaders like Zomato, Swiggy, and UberEats have set high standards for user experience in food delivery. These platforms utilize complex algorithms for recommendations, real-time tracking, and seamless payment integrations. A critical analysis of these systems reveals a strong emphasis on clean aesthetics, minimal latency, and robust state management to handle varying loads and complex user flows.")

add_main_heading("Proposed System", "2.2")
add_body("The proposed Food Delivery App seeks to emulate the seamless user experience of these market leaders while maintaining a lightweight footprint. By utilizing Next.js, the application benefits from server-side rendering (SSR) and static site generation (SSG), which significantly improves initial load times and SEO performance. The UI design prioritizes vibrant colors, glassmorphism elements, and modern typography to deliver a premium feel.")

add_main_heading("Technologies Used", "2.3")
add_sub_heading("Next.js and React", "2.3.1")
add_body("Next.js is a powerful React framework that enables server-side rendering and generates static websites for React based web applications. It provides a robust foundation for building fast, SEO-friendly web apps. React’s component-based architecture allows for the creation of reusable UI elements, facilitating easier maintenance and scalability.")
add_sub_heading("Vanilla CSS", "2.3.2")
add_body("To achieve maximum control over the design and avoid the overhead of heavy CSS frameworks, Vanilla CSS was employed. This approach allows for tailored animations, precise layout control using CSS Grid and Flexbox, and the implementation of modern design trends like dark mode and tailored HSL color palettes.")

# Chapter 3
add_chapter("SYSTEM ANALYSIS", 3)
add_main_heading("Requirement Analysis", "3.1")
add_body("Requirement analysis is a critical phase that defines the expectations of the end-users. For this application, the core functional requirements include a searchable catalog of food items, the ability to add/remove items to a cart, and a checkout simulation. Non-functional requirements dictate that the application must be responsive across all device sizes, visually stunning, and performant.")

add_main_heading("Feasibility Study", "3.2")
add_body("The project is technically feasible as it utilizes open-source technologies (Node.js, React, Next.js) that are well-documented and widely supported. Economically, the project requires minimal financial investment since it is developed locally using free tools. Operationally, the application is designed to be highly intuitive, minimizing the learning curve for end-users.")

# Chapter 4
add_chapter("SYSTEM DESIGN", 4)
add_main_heading("System Architecture", "4.1")
add_body("The application follows a standard Next.js architecture. The 'pages' or 'app' directory handles routing, while the 'components' directory houses reusable UI elements like the Navbar, FoodCard, Cart, and Checkout forms. State management is handled via React Context or robust custom hooks to ensure data consistency across the application, especially concerning cart data.")

add_main_heading("UI/UX Design", "4.2")
add_body("The design aesthetics incorporate modern web design best practices. A dark mode theme with sleek, customized HSL colors was chosen to give a premium feel. Smooth gradients and micro-animations on interactive elements (like hover states on buttons and food cards) encourage user interaction and make the interface feel dynamic and alive.")

# Chapter 5
add_chapter("IMPLEMENTATION", 5)
add_main_heading("Project Structure", "5.1")
add_body("The application was initialized using 'create-next-app'. The directory structure separates concerns efficiently: styles are kept in standard CSS files, components are modularized, and public assets like mock images are stored centrally. This structure adheres to Next.js best practices and facilitates team collaboration.")

add_main_heading("Core Components", "5.2")
add_sub_heading("Search and Filter", "5.2.1")
add_body("A dynamic search bar was implemented to allow users to filter food items in real-time. This feature utilizes React state to immediately update the displayed list of food items based on user input, ensuring a frictionless discovery process.")
add_sub_heading("Cart Management", "5.2.2")
add_body("The cart component tracks the state of selected items, quantities, and calculates the total price dynamically. It provides immediate visual feedback when an item is added or removed, ensuring the user is always aware of their current order status.")
add_sub_heading("Payment Simulation", "5.2.3")
add_body("A simulated payment flow guides the user through the checkout process, collecting necessary delivery details and confirming the order. While no actual monetary transaction occurs, the UI flow accurately represents a real-world scenario.")

# Chapter 6
add_chapter("TESTING", 6)
add_main_heading("Overview", "6.1")
add_body("Testing ensures that the application behaves as expected under various conditions. Manual testing was predominantly utilized to verify UI responsiveness, state transitions, and overall user experience across different browsers and simulated mobile devices.")

add_main_heading("Functional Testing", "6.2")
add_body("Functional testing verified that all interactive elements perform their designated actions. This included adding items to the cart, verifying the total price calculation, and ensuring the search filter correctly identifies matching food items.")

# Chapter 7
add_chapter("CONCLUSION AND FUTURE SCOPE", 7)
add_main_heading("Conclusion", "7.1")
add_body("The Food Delivery App project successfully met its primary objectives of delivering a premium, highly responsive frontend application. Utilizing Next.js and React allowed for the creation of a performant and scalable architecture. The project served as a valuable learning experience during the internship at Arzon Global, providing practical insights into modern web development workflows and UI/UX design principles.")

add_main_heading("Future Enhancements", "7.2")
add_body("Future iterations of the application could integrate a real backend database (e.g., MongoDB or PostgreSQL) for persistent data storage. Integrating a real payment gateway like Stripe, adding user authentication (OAuth or JWT), and implementing real-time order tracking via WebSockets would elevate the project to a production-ready state.")

# Appendix
doc.add_page_break()
doc.add_paragraph("APPENDIX I", style='ChapterTitle')
add_body("This section contains an overview of the core functionality. The full source code can be reviewed in the provided codebase. Key elements implemented include the Cart Context API, dynamic components in Next.js, and complex CSS styling applied across all modules.")

doc.save('Food_Delivery_App_Project_Report.docx')
