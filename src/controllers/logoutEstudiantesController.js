const logoutController = {}

logoutController.logout = async (req, res) => {
    try {
        res.clearCookie("authCookie")
        return res.status(200).json({message: "Session closed"})
    } catch (error) {
        console.error("Logout profesores error" + error);
        return res.status(500).json({message: "Internal sever error"})
    }
}

export default logoutController