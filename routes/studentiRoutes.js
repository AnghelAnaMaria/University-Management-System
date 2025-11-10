const {Router}=require("express");
const {verificaToken}=require("../middleware/middleware");
const facultateController =require("../prisma/controller/facultateController");


const router=Router();

router.post("/addFacultate",verificaToken, facultateController.addFacultate);
router.post("/addOrar",verificaToken, facultateController.addOrar);
router.post("/addStudent", facultateController.addStudent);
router.get("/Student",facultateController.getStudent);
router.get("/Facultate", facultateController.getAllFaculties);
router.get("/Orar", facultateController.getAllSchedule);
router.get("/Facultate/sorted", facultateController.getFacultateSort);
router.get("/Facultate/filtered", facultateController.getFacultateFiltered);
router.delete("/Facultate/:id",verificaToken, facultateController.deleteFacultyById);
router.delete("/Orar/:id",verificaToken, facultateController.deleteScheduleById);
router.delete("/Studenti/:id",verificaToken, facultateController.deleteStudentById);
router.put("/Facultate/:id", facultateController.updateFacultyById);
router.put("/Orar/:id", facultateController.updateScheduleByID);
router.put("/Student/:id", facultateController.updateStudentById);

router.get("/Orar/pag/one", facultateController.getOrarPaginationOne); //Offset pagination
router.get("/Orar/pag/two", facultateController.getOrarPaginationTwo); //Cursor-based pagination

module.exports = router;