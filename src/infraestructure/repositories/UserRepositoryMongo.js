import { UserModel } from "../db/UserModel.js";

class UserRepositoryMongo {

  async create(userData) {
    const user = new UserModel(userData);
    return await user.save();
  }
  
  async findByUserEmail(email) {
    return await UserModel.findOne({email:email})
  }
  async findAll() {
      return await UserModel.find()
    }
}

export default UserRepositoryMongo;
