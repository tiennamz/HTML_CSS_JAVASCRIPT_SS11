
let listStudent=[
    {ID: 1, Name: "Nguyen Van A", Age: 20, GPA: 8.5, Status: "active" },
    {ID: 2, Name: "Tran Thi Bich", Age: 17, GPA: 7.2, Status: "active" },
    {ID: 3, Name: "Le Hoang Cuong", Age: 22, GPA: 9.1, Status: "inactive" },
    {ID: 4, Name: "Pham Thi Dung", Age: 19, GPA: 6.8, Status: "active" },
]

let menu=`
=====STUDENT MANAGERMENT SYSTEM=====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0.Exit
====================================
Enter your choice:
`
// menu
    let choice;
    const displayMenu=()=>{
        choice=+prompt(menu)
    }

// Create Student: 
// Khởi tạo thực thể sinh viên mới. 
// Dữ liệu nhập từ người dùng phải được đóng gói thành đối tượng và đẩy vào mảng quản lý tổng.
    let idOrigin=4;
    const createStudent=(arrayStudent)=>{
        let newStudent={}
        let name="",age="",gpa="",status=""
        idOrigin++
        // name
        do {
            name=prompt("Enter name student")
        if(!name){
            alert("Name cannot be empty")
        }
        } while (!name);
        // age
        do {
            age=+prompt("Enter age student")
            if(!age || !Number.isInteger(age) || age<0){
                alert("Invalid age")
            }
        } while (!age || !Number.isInteger(age) || age<0);
        // gpa
        do {
            gpa=+prompt("Enter GPA (0-10.0)")
            if(isNaN(gpa) || !gpa || gpa<0 || gpa>10){
                alert("Invalid GPA")
            }
        } while (isNaN(gpa) || !gpa|| gpa<0 || gpa>10);
        // status 
        do {
            status=prompt("Enter status(active/inactive)").toLowerCase().trim()
            if(!status || (status!="active" && status!="inactive")){
                alert(`Status must be "active" or "inactive"`)
            }
        } while (!status || (status!="active" && status!="inactive"));

        // Gán lại vào newStudent
        newStudent.ID=idOrigin
        newStudent.Name=name
        newStudent.Age=age
        newStudent.Status=status
        newStudent.GPA=gpa
        // gán newStudent vào product
        arrayStudent.push(newStudent)
        alert("Add student successful")
        return arrayStudent
    }    

// Read All Students: 
// Duyệt và xuất toàn bộ danh sách sinh viên hiện có. 
// Yêu cầu định dạng dữ liệu đầu ra chuyên nghiệp (ví dụ: dạng bảng hoặc chuỗi ký tự phân tách).
    const readAllStudent=(arrayStudent)=>{
        let allStudents=arrayStudent.map((el)=>{
            return `ID: ${el.ID} | Name: ${el.Name} | Age: ${el.Age}  | GPA: ${el.GPA} | Status: ${el.Status} \n`
        })
        return allStudents.join("")
    }

// Filter Scholarship Candidates: 
// Sử dụng cơ chế lọc để trích xuất danh sách sinh viên có điểm GPA > 8.0. 
// Trả về kết quả là danh sách các bản ghi thỏa mãn điều kiện.
    const filterSchoolshipByGpa=(arrayStudent)=>{
        let resultFilter=arrayStudent.filter((el)=>{
            return el.GPA>8.0
        })
        return resultFilter
    }

// Update Student Profile: 
// Truy vấn sinh viên theo id. 
// Nếu bản ghi tồn tại, cho phép ghi đè (overwrite) các thuộc tính name và gpa.

    const updateStudentById=(id,arrayStudent)=>{
        let resultUpdate=arrayStudent.filter((el)=>{
            return el.ID==id
        })
        if(resultUpdate.length==0){
            alert(`Not found ID ${id}`)
            return 0
        }else{
            alert(`
Found:
${readAllStudent(resultUpdate)}
Leave blank to keep current value
                `)
                do {
                    resultUpdate[0].Name=prompt("Enter new student name")
                    if(!resultUpdate[0].Name){
                        alert("Invalid new name")
                    }
                } while (!resultUpdate[0].Name);
                do {
                    resultUpdate[0].GPA=+prompt("Enter new student gpa")
                    if(isNaN(resultUpdate[0].GPA) || resultUpdate[0].GPA<0 || resultUpdate[0].GPA>10 || !resultUpdate[0].GPA){
                        alert("Invalid new GPA")
                    }
                } while (isNaN(resultUpdate[0].GPA) || resultUpdate[0].GPA<0 || resultUpdate[0].GPA>10 || !resultUpdate[0].GPA);
            alert("Update successful student")
        }
    }   
    
// Delete Record: 
// Thực hiện truy vấn theo id và loại bỏ hoàn toàn đối tượng tương ứng khỏi mảng dữ liệu gốc.
    const deleteStudentById=(id, arrayStudent)=>{
        let resultDelete=arrayStudent.findIndex((el)=>{
            return el.ID==id
        })
        let choiceDelete=""
        do {
            choiceDelete=prompt(`
Are you sure want to delete
ID: ${arrayStudent[resultDelete].ID} | Name: ${arrayStudent[resultDelete].Name} | Age: ${arrayStudent[resultDelete].Age}  | GPA: ${arrayStudent[resultDelete].GPA} | Status: ${arrayStudent[resultDelete].Status}

Type "yes" to confirm:            `).toLowerCase().trim()
                if(!choiceDelete){
                    alert("Please input your choice")
                }
        } while (!choiceDelete);
            if(choiceDelete=="yes"){
                alert(`Student ${arrayStudent[resultDelete].Name} has been deleted.`)
                arrayStudent.splice(resultDelete,1)
            }else{
                alert("Delete cancelled")
            }
    }

// Compliance Verification: 
// Xác định sự tồn tại của ít nhất một bản ghi có thuộc tính age < 18.
// Kiểm chứng xem toàn bộ danh sách có đồng nhất trạng thái status === "active" hay không.
    const complianceVerification=(arrayStudent)=>{
        let isAge="NO"
        let isStatus="NO"
        // age
        let resultAge=arrayStudent.filter((el)=>{
            return el.Age<18
        })
        let personAgeUnger18=resultAge.map((el)=>{
            return `-> ${el.Name} (age: ${el.Age}) \n`
        })
        if(resultAge.length!=0){
            isAge="YES"
        }
        let finalResult=`====${("Compliance Verification").toUpperCase()}==== \n
Has at least one student under 18: ${isAge}`
        if(isAge=="YES"){
            finalResult+=`\n Minors found: \n ${personAgeUnger18.join("")}`
        }

        // status
        let resultStatus=arrayStudent.filter((el)=>{
            return el.Status=="inactive"
        })
        let personHasStatusInactive=resultAge.map((el)=>{
            return `-> ${el.Name} (Status: ${el.Status}) \n`
        })
        if(resultStatus.length!=0){
            isStatus="YES"
        }
        finalResult+=`\n All students have "acticve" status: ${isStatus}  `
        if(isStatus=="YES"){
            finalResult+=`\n Inactive student: \n ${personHasStatusInactive.join("")}`
        }
        alert(finalResult)
    }

// Academic Statistics: 
// Tính toán giá trị trung bình cộng GPA toàn danh sách. 
// Yêu cầu sử dụng phương thức tích lũy dữ liệu.
    const academicStatistics=(arrayStudent)=>{
        let totalStudent=arrayStudent.length
        let totalGpaSum=arrayStudent.reduce((acc,cur)=>{
            return acc+= cur.GPA
        },0)
        let averageGpa=totalGpaSum/totalStudent
        let highestGpa=arrayStudent.reduce((acc,cur)=>{
            return acc> cur.GPA ? acc : cur.GPA
        })
        let personHasHighestGpa
        arrayStudent.forEach((el)=>{
            if(el.GPA==highestGpa){
                personHasHighestGpa=`${el.Name} (${el.GPA})`
            }
        })
        let lowestGpa=arrayStudent.reduce((acc,cur)=>{
            return acc< cur.GPA ? acc : cur.GPA
        })
        let personHasLowestGpa
        arrayStudent.forEach((el)=>{
            if(el.GPA==lowestGpa){
                personHasLowestGpa=`${el.Name} (${el.GPA})`
            }
        })
        let resultGpa=`=====${("Academic Statistics").toUpperCase()}=====
Total student: ${totalStudent}
Totat GPA sum: ${totalGpaSum.toFixed(2)}
Avarage GPA: ${averageGpa.toFixed(2)}

Highest GPA: ${personHasHighestGpa}
Lowest GPA: ${personHasLowestGpa}`
        alert(resultGpa)

    }
    
// Data Normalization: 
// Tạo ra một bản sao danh sách mới với thuộc tính name được chuẩn hóa thành định dạng UPPERCASE (In hoa).
    const dataNormalization=(arrayStudent)=>{
        let allStudents=arrayStudent.map((el)=>{
            return `ID: ${el.ID} | Name: ${(el.Name).toUpperCase()} | Age: ${el.Age}  | GPA: ${el.GPA} | Status: ${el.Status} \n`
        })
        return allStudents.join("")
    }

do {
    displayMenu()
    switch (choice) {
        case 1:
            createStudent(listStudent)
            break;
        case 2: 
            alert(`
=====ALL STUDENT=====
----------------------------------------------------------------
${readAllStudent(listStudent)}
----------------------------------------------------------------
Total: ${listStudent.length} student(s)`);
            
            break;
        case 3:
            alert(`
=====SCHOLARSHIP CANDIDTES(GPA >8.0)=====
----------------------------------------------------------------
${readAllStudent(filterSchoolshipByGpa(listStudent))}
----------------------------------------------------------------
Total: ${filterSchoolshipByGpa(listStudent).length} student(s)`);
            
            break;
        case 4:
            let idUpdate=+prompt("Enter student ID to update");
                updateStudentById(idUpdate,listStudent)
            break;
        case 5:
            let idDelete=+prompt("Enter student to delete")
            deleteStudentById(idDelete,listStudent)
            break;
        case 6:
            complianceVerification(listStudent)
            break;
        case 7:
            academicStatistics(listStudent)
            
            break;
        case 8:
            alert(`
=====${("Normalization Data(uppercase name").toUpperCase()}=====
----------------------------------------------------------------
${dataNormalization(listStudent)}
----------------------------------------------------------------
Total: ${listStudent.length} student(s)`);
            break;
        case 0:
            alert("Thanks for using my app")
            break;
    
        default:
            alert("Invalid choice! Please input a number from 0 to 8")
            break;
    }
} while (choice!==0);