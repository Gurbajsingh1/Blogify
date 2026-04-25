const {Schema, model,}=require("mongoose");
const bcrypt=require("bcrypt");

const userSchema=new Schema(
    
    {
       fullname:{
         type:String,
         required:true,
       },
        
       email:{
         type:String,
         required:true,
         unique:true,
       },
          
        password:{
         type:String,
         required:true,

       },
       profileImageUrl:{
          type:String,
          default:"/images/user.jpg",
       },
        role:{
          type:String,
          enum:["User","Admin"],
          default:"User",
       }
    
    },{ timestamps: true }
  
)


 // Virtual field for password confirmation
userSchema.virtual("confirmPassword")
  .get(function () {
    return this._confirmPassword;
  })
  .set(function (value) {
    this._confirmPassword = value;
  });

//hashing pasword before saving
 userSchema.pre("save", async function (next) {
  const user = this;

  // agar password change hi nahi hua to skip
  if (!user.isModified("password")) {
    return next();
  }
      // check password confirmation
    if (this.password !== this.confirmPassword) {
      throw new Error("Passwords do not match");
    }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(user.password, salt);

  next();
});



const User = model("user", userSchema);
 
 module.exports = User;