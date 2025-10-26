const personSchema = new mongoose.Schema(
    {
        ID:{
            type: int,
            required: true,
        },
        email:{
            type: String,
            required: true,
        },
        password:{
            type: String,
            required: true,
        },
        userType:{
            type: Boolean,
            required: true,
    
        },
        university:{
            type: String,
            required: true,

        }, 
        name:{
            type: String,
            required: true,
        },
        major:{
            type: String,
            required: true,
        },
        skillsIssues:{
            type: String,
            required: true,
        },
        experienceHelp:{
          type: String,  
          required: true, 
        },
        availability:{
            type: Boolean,
            required: true,
        },
    },
    {
        timestamps: true
    }
);
const Person= mongoose.model('Person', personSchema);
export default Person;