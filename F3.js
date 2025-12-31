function createIdGenerator(prefix) {
  let current = 1;
  
  return function() {
    const id = `${prefix}-${current}`;
    current++;
    return id;
  };
}

const genStudentId = createIdGenerator("STU");
console.log(genStudentId()); // "STU-1"
console.log(genStudentId()); // "STU-2"

const genCourseId = createIdGenerator("CRS");
console.log(genCourseId());  // "CRS-1"
