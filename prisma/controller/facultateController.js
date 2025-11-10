const {PrismaClient, Roles}= require("@prisma/client");
const prisma=new PrismaClient();
const jwt= require("jsonwebtoken");

module.exports.addFacultate= async (req,res)=>{
    const data =req.body;
    console.log(data);
    try {
        console.log("in try")
        const user= await prisma.facultate.create({
            data:{
                denumire: data.denumire,
                domeniu: data.domeniu,
                oras: data.oras, 
                email: data.email,
            },
        });
        if(user){
            console.log("avem");
        }
        res.status(200).send("okey")
    } catch (err) 
    {
        console.log("Erore intermediara, dati iar Facultatea.")
    }

};

module.exports.addOrar= async (req,res)=>{
    const {sala, ora, profesor } =req.body;
    try {
        const user= await prisma.orar.create({
            data:{
                sala,
                ora,
                profesor,
            },
        });
        if(user){
            console.log("avem");
        }
        res.status(200).send("okey")
    } catch (err) 
    {
        console.log("Erore intermediara, dati iar Orarul.")
    }

};

module.exports.addStudent= async (req,res)=>{
    const {numarMatricol, nume, anStudiu, idFacultate, idOrar } =req.body;
    try {
        const user= await prisma.studenti.create({
            data:{
                numarMatricol,
                nume,
                anStudiu, 
                idFacultate,
                idOrar,
            },
        });
        if(user){
            console.log("avem");
        }
        res.status(200).send("okey")
    } catch (err) 
    {
        console.log("Erore intermediara, dati iar Studentul.")
    }

};

module.exports.getStudent = async (req, res) => {
    try {
        const students = await prisma.studenti.findMany();

        
        res.status(200).json(students);
    } catch (error) {
        console.error('Eroare la obținerea tuturor studenților:', error);
        res.status(500).json({ error: 'Eroare la obținerea tuturor studenților.' });
    }
};

module.exports.getAllFaculties = async(req, res) => {
    try {
        const faculties = await prisma.facultate.findMany();
        res.status(200).json(faculties);
    } catch (error) {
        console.error('Eroare la obținerea tuturor facultăților:', error);
        res.status(500).json({ error: 'Eroare la obținerea tuturor facultăților.' });
    }
};

module.exports.getAllSchedule = async(req, res) => {
    try {
        
        const schedule = await prisma.orar.findMany();
        res.status(200).json(schedule);
    } catch (error) {
        
        console.error('Eroare la obținerea tuturor înregistrărilor din tabelul Orar:', error);
        res.status(500).json({ error: 'Eroare la obținerea tuturor înregistrărilor din tabelul Orar.' });
    }
};

module.exports.deleteFacultyById = async(req, res) => {
    const { id } = req.params;

    try {
        const deletedFaculty = await prisma.facultate.delete({
            where: {
                id: id
            }
        });
        res.status(200).json(deletedFaculty);
    } catch (error) {
        console.error('Eroare la ștergerea facultății:', error);
        res.status(500).json({ error: 'Eroare la ștergerea facultății.' });
    }
};


module.exports.deleteScheduleById = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedSchedule = await prisma.orar.delete({
            where: {
                id: id
            }
        });
        res.status(200).json(deletedSchedule);
    } catch (error) {
        console.error('Eroare la ștergerea înregistrării din tabelul Orar:', error);
        res.status(500).json({ error: 'Eroare la ștergerea înregistrării din tabelul Orar.' });
    }
};


module.exports.deleteStudentById = async (req, res) => {
    const { id } = req.params;

    try {
        
        const deletedStudent = await prisma.studenti.delete({
            where: {
                id: id
            }
        });

        res.status(200).json(deletedStudent);
    } catch (error) {
        console.error('Eroare la ștergerea studentului:', error);
        res.status(500).json({ error: 'Eroare la ștergerea studentului.' });
    }
};


module.exports.updateFacultyById = async(req, res) => {
    const { id } = req.params;
    const { denumire, domeniu, oras, email } = req.body;

    try {
        const updatedFaculty = await prisma.facultate.update({
            where: {
                id: id
            },
            data: {
                denumire,
                domeniu,
                oras,
                email
            }
        });

        res.status(200).json(updatedFaculty);
    } catch (error) {
        console.error('Eroare la actualizarea facultății:', error);
        res.status(500).json({ error: 'Eroare la actualizarea facultății.' });
    }
};

module.exports.updateScheduleByID = async(req, res)=>{
    
    const {id} = req.params;
    const {sala, ora, profesor}=req.body

    try {
        const updatedSchedules = await prisma.orar.update({
            where: {
                id:id
            },
            data: {
                sala,
                ora,
                profesor
            }
        });
        res.status(200).json(updatedSchedules);
    } catch (error) {
        console.error('Eroare la actualizarea înregistrărilor din tabelul Orar:', error);
        res.status(500).json({ error: 'Eroare la actualizarea înregistrărilor din tabelul Orar.' });
    }
};

module.exports.updateStudentById = async(req, res) => {
    const { id } = req.params;
    const { numarMatricol, nume, anStudiu, idFacultate, idOrar } = req.body;

    try {
        const updatedStudent = await prisma.studenti.update({
            where: {
                id: id
            },
            data: {
                numarMatricol,
                nume,
                anStudiu,
                facultate: { connect: { id: idFacultate } },
                orar: { connect: { id: idOrar } }
            }
        });
        res.status(200).json(updatedStudent);
    } catch (error) {
        console.error('Eroare la actualizarea studentului:', error);
        res.status(500).json({ error: 'Eroare la actualizarea studentului.' });
    }
};



module.exports.getFacultateSort = async (req, res) => {
    try {
        const facOrdered = await prisma.facultate.findMany({
            orderBy: [
                {
                    denumire: 'asc'
                }
            ]
          })

        res.status(200).json(facOrdered);
    } catch (error) {
        console.error('Error getting all students:', error);
        res.status(500).json({ error: error});
    }
};

module.exports.getFacultateFiltered= async(req,res)=>{
       try{
          const result = await prisma.facultate.findMany({
            where: 
                {
                domeniu: {
                    equals: "mate"
                }
            }
            
          })
          res.status(200).json(result);
       } catch(error){
         console.error('Error filter ', error);
         res.status(500).json({ error: "" + error});
       }
};

module.exports.getOrarPaginationOne= async(req,res)=>{   //Offset pagination
    try{
        const results= await prisma.orar.findMany({
            skip:1,
            take:3,
        })
        res.status(200).json(results);

    } catch(error){
        console.error('Error filter ', error);
        res.status(500).json({ error: "" + error});
    }
};

module.exports.getOrarPaginationTwo= async(req,res)=>{ //paginarea bazată pe cursor utilizează un 
                                     //cursor, care este o referință către ultimul element din pagina anterioară.
     try{
        const firstQueryResults = await prisma.post.findMany({
        take: 2,
        where:{
            ora:{
                equals:"12:00"
            },
        },
        orderBy:{
            id:'asc',
        },

        })
        const lastPostInResults = firstQueryResults[3]
        const myCursor = lastPostInResults.id
        const secondQueryResults = await prisma.post.findMany({
            take:4,
            skip:1,
            cursor:{
               id: myCursor,
            },
            where:{
                ora:{
                    equals:"12:00"
                },
            },
            orderBy:{
                id:'asc',
            },
        })
     }catch(error){
        console.error('Error filter ', error);
        res.status(500).json({ error: "" + error});
     }

};