import menuModel from "../model/menuModel.js";

export const createMenu = async (req, res, next) => {
    try {
        const { dishes, date, capacity, image } = req.body;
        const menu = await menuModel.create({ dishes, date, capacity, image });

        res.status(201).json({
            success: true,
            message: "New dish added",
            data: menu,
        });
    } catch (error) {
        next(error);
    }
};

export const updateMenu = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { dishes, date, capacity, image } = req.body;
        const updateData = { dishes, date, capacity, image };

        Object.keys(updateData).forEach((key) => {
            if (updateData[key] === undefined) {
                delete updateData[key];
            }
        });

        const menu = await menuModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!menu) {
            res.status(404);
            throw new Error("Menu not found");
        }

        res.status(200).json({
            success: true,
            message: "Menu updated successfully",
            data: menu,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteMenu = async (req, res, next) => {
    try {
        const { id } = req.params;
        const menu = await menuModel.findByIdAndDelete(id);

        if (!menu) {
            res.status(404);
            throw new Error("Menu not found");
        }

        res.status(200).json({
            success: true,
            message: "Menu deleted successfully",
            data: menu,
        });
    } catch (error) {
        next(error);
    }
};

export const getMenu=async(req,res,next)=>{
    try {
        const menus=await menuModel.find({})
        if(menus.length===0){
            res.status(404)
            throw new Error("No menus Found")
        }
        res.status(200).json({
            success:true,
            message:"All menus displayed",
            data:menus
        })
    } catch (error) {
        next(error)
    }
}