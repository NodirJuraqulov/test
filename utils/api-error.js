class ApiError extends Error {
    constructor(status, message) {
        super(message)
        this.status = status
    }

    static NotFound(message = "Topilmadi!") {
        return new ApiError(404, message)
    }

    static Unauthorized(message = "Ruxsat yo'q!") {
        return new ApiError(401, message)
    }

    static BadRequest(message = "Noto'g'ri ma'lumot!") {
        return new ApiError(400, message)
    }

    static Forbidden(message = "Kirish taqiqlangan!") {
        return new ApiError(403, message)
    }
}

module.exports = ApiError