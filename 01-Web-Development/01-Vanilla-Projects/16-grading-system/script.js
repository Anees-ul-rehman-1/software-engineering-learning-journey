const sidebar = document.querySelector('aside');
const sidebarClose = document.querySelector('.sidebarClose');
const addSubBtn = document.querySelector('.addBtn');
const dynamicTable = document.querySelector('.dynamicTable');
const profileName = document.querySelector('.userName');
const studentName = document.querySelector('#studentName');
const fatherName = document.querySelector('#fatherName');
const classBatch = document.querySelector('#class');
const date = document.querySelector('#date');
const overallMarks = document.querySelector('.summaryBox');
const performanceBox = document.querySelector('.performance');
const allPercentage = document.querySelectorAll('.totalPercentage');
const allGained = overallMarks.querySelector('.marksGained');
const finalResult = overallMarks.querySelector('.finalResult');
const finalGrade = document.querySelectorAll('.finalGrade');
const fial = overallMarks.querySelectorAll('.fResult');
const finalCircle = document.querySelector('.finalRCircle');
const spinner = document.querySelector('.pageLoader');
const printResult = document.querySelectorAll('.printResult');
const resultModel = document.querySelector('.modalOverlay');
const closeResultModel = document.querySelector('#closeModelBtn');
const resDynamicTable = document.querySelector('.resdynamicTable');
const resStudentInfo = document.querySelector('.resStudentData');


// pageLoader spinner timeSet
const minimumTime = 1000;
const loaderStartTime = performance.now();
window.addEventListener('load', () => {
    const elapsedTime = loaderStartTime - performance.now();
    const remainingTime = Math.max(0, minimumTime - elapsedTime);

    setTimeout(() => {
        spinner.classList.add('inActive');
    }, remainingTime);
});

// area click handler in sidebar
sidebar.addEventListener('click', (e) => {
    sidebar.classList.add('expanded');
});

sidebarClose.addEventListener('click', (e) => {
    sidebar.classList.toggle('expanded')
    e.stopPropagation();
});


// result form filling on the basis of home page form 
const resStuName = resStudentInfo.querySelector('.resStuName');
const resFatherName = resStudentInfo.querySelector('.resFatherName');
const resClass = resStudentInfo.querySelector('.resClass');
const resDate = resStudentInfo.querySelector('.resDate');
const resTObtained = document.querySelector('.grandObtained');
const resGTotal = document.querySelector('.grandTotal');
const resPercentage = document.querySelector('.grandPercentage');
const resGrade = document.querySelector('.resGrade')
// creating profileName on the basis of studentName
studentName.addEventListener('input', () => {
    // updating profileName from studentName
    profileName.innerText = studentName.value || 'Unknown';
    resStuName.innerText = studentName.value || 'Unknown';
});
classBatch.addEventListener('input', () => {
    resClass.innerText = classBatch.value || 'Not Entered';
});
date.addEventListener('input', () => {
    resDate.innerText = date.value || 'Not Entered';
});
fatherName.addEventListener('input', () => {
    resFatherName.innerText = fatherName.value || 'Not Entered';
});

// download pdf btn print button  
const directPrintBtn = document.querySelector('#directPrintBtn');
const downloadPdfBtn = document.querySelector('#downloadPdfBtn');
const printableCard = document.querySelector('.printableCard');

if (directPrintBtn) {
    directPrintBtn.addEventListener('click', () => {
        window.print();
    });
}

downloadPdfBtn.addEventListener('click', async () => {
    const printableCard = document.querySelector('.printableCard');
    const studentNameElement = document.querySelector('.resStuName');
    let rawName = studentNameElement ? studentNameElement.innerText.trim() : 'Student';

    if (!rawName || rawName.includes('_') || rawName === 'Unknown') {
        rawName = 'Student';
    }


    const filename = `${rawName}_Result_Card.pdf`;

    const canvas = await html2canvas(printableCard, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/jpeg', 1.0);

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight)

    pdf.save(filename)
});


// serial number update helper 
const updateSerialNumbers = () => {
    const rows = dynamicTable.querySelectorAll('tr');
    const resRows = resDynamicTable.querySelectorAll('tr');
    rows.forEach((row, index) => {
        row.children[0].innerText = index + 1;
    });

    resRows.forEach((row, index) => {
        row.children[0].innerText = index + 1;
    })
}

// creating new row in table 
const addSubject = (subData = null) => {
    let rowCount = dynamicTable.children.length + 1;
    let newSub = document.createElement('tr');
    let subResult = document.createElement('tr');
    newSub.innerHTML = `<td class="serialNumber">${rowCount}</td> 
        <td><input type="text" placeholder="Enter Subject"></td> 
        <td><input type="number" class="obtMarks" placeholder="Obt Marks"> </td> 
        <td><input type="number" class="totalMarks" placeholder="Total Marks"> </td> 
        <td class="percentage">-</td > 
        <td class="grade">-</td> 
        <td class="status">-</td> 
        <td class="deleteIcon"><i data-lucide="trash"></i></td >
    `;
    dynamicTable.append(newSub);
    if (window.lucide) lucide.createIcons();

    subResult.innerHTML = `<td class="serialNumber">${rowCount}</td>
        <td class="newSubName"></td>
        <td class="resPercentage"></td>
        <td class="resObtMarks"></td>
        <td class="resTotalMarks"></td>
    `;

    resDynamicTable.append(subResult);

    const obtMarks = newSub.querySelector('.obtMarks');
    const totalMarks = newSub.querySelector('.totalMarks');
    const percentage = newSub.querySelector('.percentage');
    const grade = newSub.querySelector('.grade');
    const status = newSub.querySelector('.status');
    const dltSubject = newSub.querySelector('.deleteIcon');
    const resObtMarks = subResult.querySelector('.resObtMarks');
    const resTotalMarks = subResult.querySelector('.resTotalMarks');
    const resPercentage = subResult.querySelector('.resPercentage');

    // claculate function for percentage 
    const calculateRow = () => {
        const obt = parseFloat(obtMarks.value) || 0;
        const total = parseFloat(totalMarks.value) || 0;
        resObtMarks.innerText = obt;
        resTotalMarks.innerText = total;

        if (total > 0 && obt <= total) {
            const percent = ((obt / total) * 100).toFixed(2);
            percentage.innerText = `${percent}%`;
            resPercentage.innerText = `${percent}%`;
            perfPercent.innerText = percentage.innerText;
            Object.assign(progressBar.style, {
                width: percentage.innerText
            })

            //  status check
            if (percent >= 50) {
                status.innerText = `Pass`;
            } else {
                status.innerText = `Fail`;
            }

            // grade check 
            if (percent >= 90) grade.innerText = `A+`;
            else if (percent >= 80) grade.innerText = `A`;
            else if (percent >= 70) grade.innerText = `B`;
            else if (percent >= 60) grade.innerText = `C`;
            else if (percent >= 50) grade.innerText = `D`;
            else if (percent >= 0) grade.innerText = `F`;
        } else {
            percentage.innerText = `Please enter valid marks.`;
        }

        updateOverallTotal();
        saveDataToLocalStorage();
    };

    const removeSub = () => {
        newSub.remove();
        newSubPerformance.remove();
        subResult.remove();
        updateSerialNumbers();
        updateOverallTotal();
        saveDataToLocalStorage();

        if (dynamicTable.children.length === 0) {
            Object.assign(finalCircle.style, {
                background: '#bbe8cc'
            })
        }
    }

    let newSubPerformance = document.createElement('div');
    newSubPerformance.classList.add('performanceLine', 'stack');
    newSubPerformance.innerHTML = `<div class="marksPercentage">
                                       <span class="newSubName"></span>
                                       <span class="perfPercent">0%</span>
                                    </div>
                                    <div class="line">
                                        <div class="progressed"></div>
                                    </div>`;
    performanceBox.append(newSubPerformance);

    const subjectInput = newSub.querySelector('td input[type="text"]');
    const newSubName = newSubPerformance.querySelector('.newSubName');
    const resNewSubName = subResult.querySelector('.newSubName');
    const perfPercent = newSubPerformance.querySelector('.perfPercent');
    const progressBar = newSubPerformance.querySelector('.progressed');

    // subject name sync for performance box
    subjectInput.addEventListener('input', () => {
        newSubName.innerText = subjectInput.value || 'subject';
        resNewSubName.innerText = subjectInput.value || 'subject';
    });

    // Event attach
    obtMarks.addEventListener('input', calculateRow);
    totalMarks.addEventListener('input', calculateRow);
    dltSubject.addEventListener('click', removeSub);
    saveDataToLocalStorage();

    if (subData) {
        subjectInput.value = subData.name || '';
        obtMarks.value = subData.obtMarks || '';
        totalMarks.value = subData.totalMarks || '';

        // UI span manual sync
        newSubName.innerText = subData.name || 'subject';
        resNewSubName.innerText = subData.name || 'subject';

        calculateRow();
    }
}

// updating total obtaining marks and total  of all subject
const updateOverallTotal = () => {
    const rows = dynamicTable.querySelectorAll('tr');
    let grandObtained = 0;
    let grandTotal = 0;
    let grandPercentage = '-';

    rows.forEach((row) => {
        let obtMarks = row.querySelector('.obtMarks');
        let totalMarks = row.querySelector('.totalMarks');
        if (obtMarks && totalMarks) {
            grandObtained += parseFloat(obtMarks.value) || 0;
            grandTotal += parseFloat(totalMarks.value) || 0;
        }

    });

    if (grandTotal > 0 && grandObtained <= grandTotal) {

        const percent = (grandObtained / grandTotal) * 100;
        grandPercentage = `${percent.toFixed(2)}%`;
        resPercentage.innerText = `${grandPercentage}`;

        // overall status check
        if (percent === 0) {
            finalGrade.forEach((grade) => grade.innerText = '-');
            resGrade.innerText = 'Fail';
            finalResult.innerText = '-';
            fial.forEach((box) => box.classList.remove('fail'));
        } else if (percent >= 50) {
            finalResult.innerText = 'Pass';
            fial.forEach((box) => box.classList.remove('fail'));
        } else {
            finalGrade.forEach((grade) => grade.innerText = '-')
            finalResult.innerText = 'Fail';
            fial.forEach((box) => box.classList.add('fail'));
        }

        if (percent > 0) {
            if (percent >= 90) {
                finalGrade.forEach((grade) => grade.innerText = 'A+');
                resGrade.innerText = 'A+';
            } else if (percent >= 80) {
                finalGrade.forEach((grade) => grade.innerText = 'A');
                resGrade.innerText = 'A'
            } else if (percent >= 70) {
                finalGrade.forEach((grade) => grade.innerText = 'B');
                resGrade.innerText = 'B'
            } else if (percent >= 60) {
                finalGrade.forEach((grade) => grade.innerText = 'C');
                resGrade.innerText = 'C';
            } else if (percent >= 50) {
                finalGrade.forEach((grade) => grade.innerText = 'D');
                resGrade.innerText = 'D';
            } else {
                finalGrade.forEach((grade) => grade.innerText = 'F');
                resGrade.innerText = 'F';
            }
        } else {
            finalGrade.forEach((grade) => grade.innerText = '-');
        }

    } else {
        finalResult.innerText = '-';
        finalGrade.forEach((grade) => grade.innerText = '-');
        grandPercentage = '-'
        fial.forEach((box) => box.classList.remove('fail'));
    }

    allPercentage.forEach((percent) => {
        percent.innerText = grandPercentage;
    });

    // filling green color in final result circle on the basis of grandPercentage 
    Object.assign(finalCircle.style, {
        background: `conic-gradient(#16A34A ${grandPercentage}, #bbe8cc 0%)`
    });

    resTObtained.innerText = `${grandObtained.toFixed(0)}`;
    resGTotal.innerText = `${grandTotal.toFixed(0)}`;
    allGained.innerText = `${grandObtained.toFixed(0)} / ${grandTotal.toFixed(0)}`;
}

// displaying result card and adding content in result box
printResult.forEach((button) => {
    button.addEventListener('click', () => {
        resultModel.classList.add('modalShow');
    })
});

// closing result card model 
closeResultModel.addEventListener('click', () => {
    resultModel.classList.remove('modalShow');
});

addSubBtn.addEventListener('click', addSubject);

// progrms for saving data to local storage aur filling back on refresh etc
const saveDataToLocalStorage = () => {
    // taking data from student Info form 
    const studentInfo = {
        name: studentName?.value || '',
        fathername: fatherName?.value || '',
        class: classBatch?.value || '',
        date: date?.value || ''
    }

    const subjects = [];
    const rows = dynamicTable.querySelectorAll('tr');
    let i = 0;
    rows.forEach(row => {
        const subInput = row.querySelector('td input[type="text"]');
        const obtInput = row.querySelector('.obtMarks');
        const totalInput = row.querySelector('.totalMarks');

        if (subInput && obtInput && totalInput) {
            subjects.push({
                name: subInput.value,
                obtMarks: obtInput.value,
                totalMarks: totalInput.value
            });
        }
    });

    // main app data 
    const appData = {
        studentInfo,
        subjects
    }

    // saving data in local Storage
    localStorage.setItem('gradeflowData', JSON.stringify(appData));
}

const loadDataFromStorage = () => {
    const savedData = localStorage.getItem('gradeflowData');

    if (!savedData) return;

    const { studentInfo, subjects } = JSON.parse(savedData);

    // restore student Information
    if (studentInfo) {
        if (studentName) studentName.value = studentInfo.name || '';
        if (fatherName) fatherName.value = studentInfo.fathername || '';
        if (classBatch) classBatch.value = studentInfo.class || '';
        if (date) date.value = studentInfo.date || '';

        profileName.innerText = studentInfo.name || 'Unknown';
        resStuName.innerText = studentInfo.name || 'Unknown';
        resFatherName.innerText = studentInfo.fathername || 'Not Entered';
        resClass.innerText = studentInfo.class || 'Not Entered';
        resDate.innerText = studentInfo.date || 'NOt Entered';
    }

    if (subjects && subjects.length > 0) {
        dynamicTable.innerHTML = '';
        resDynamicTable.innerHTML = '';
        performanceBox.innerHTML = '';

        subjects.forEach(sub => {
            addSubject(sub);
        });
    }

    updateOverallTotal();
};

// updating local storage when anything changed in form inputs
[studentName, fatherName, classBatch, date].forEach(element => {
    element.addEventListener('input', saveDataToLocalStorage)
});

window.addEventListener('DOMContentLoaded', () => {
    loadDataFromStorage();
})