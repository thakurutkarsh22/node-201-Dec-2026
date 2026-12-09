// db.employees.insertMany([
//   {_id: 1, name: 'Clark', dept: 'Sales' },
//   {_id: 2, name: 'Dave', dept: 'Accounting' },
//   {_id: 3, name: 'Ava', dept: 'Sales' }
// ]);

// db.employees.find({dept: 'Sales'});


/**
 * C - CREATE
 * R - reading
 * U - Update
 * D - delete
 * 
 */




// CREATE THE RECORDS 

// db.users.insertOne({
//     "name": "utkarsh",
//     "age": 29,
//     "hobbies": ["sleeping"],
//     "alive": true,
//     "gender": "male"
// });

print( '------------ INSERTING THE RECORDS -----------')

db.users.insertMany([
    {
        name: "utkarsh",
        age: 29,
        hobbies: ["sleeping"],
        alive: true,
        gender: "male"
    },
    {
        name: "rahul",
        age: 25,
        hobbies: ["cricket", "reading"],
        alive: true,
        gender: "male"
    },
    {
        name: "priya",
        age: 24,
        hobbies: ["dancing", "singing"],
        alive: true,
        gender: "female"
    },
    {
        name: "amit",
        age: 32,
        hobbies: ["coding", "gaming"],
        alive: true,
        gender: "male"
    },
    {
        name: "neha",
        age: 27,
        hobbies: ["painting", "traveling"],
        alive: true,
        gender: "female"
    },
    {
        name: "rohit",
        age: 30,
        hobbies: ["football", "music"],
        alive: true,
        gender: "male"
    },
    {
        name: "sneha",
        age: 22,
        hobbies: ["cooking", "reading"],
        alive: true,
        gender: "female"
    },
    {
        name: "vikas",
        age: 35,
        hobbies: ["swimming", "cycling"],
        alive: true,
        gender: "male"
    },
    {
        name: "anjali",
        age: 28,
        hobbies: ["photography", "traveling"],
        alive: true,
        gender: "female"
    },
    {
        name: "karan",
        age: 26,
        hobbies: ["gaming", "watching movies"],
        alive: true,
        gender: "male"
    }
]);



// GET all the records / READ THE RECORDS 

print( '------------ GET ALL THE RECORDS -----------')

db.users.find({}) // ME finding all the data in USERS collection


// find the data where gender is male

print( '------------ GET ALL THE MALE USERS -----------')

db.users.find({ gender: 'male'});


print( '------------ GET ALL THE FEMALE USERS -----------')
db.users.find({ gender: 'female'});



print( '------------ update utkarsh record  -----------')
// 1. who to select for updation 
// 2.  what do you want to update 
db.users.updateOne( { name: "utkarsh"  }, { $set: { age: 30 }   }  )


print( '------------ GET ALL THE MALE USERS -----------')

db.users.find({ gender: 'male'});


print( '------------ DELETE THE RECORD -----------')

db.users.deleteOne({ name: 'utkarsh'  });


print( '------------ GET ALL THE MALE USERS AFTER DELETE -----------')

db.users.find({ gender: 'male'});
