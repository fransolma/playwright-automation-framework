class VerifyLoginApi {
    constructor(request) {
        this.request = request;
    }

    async verifyLogin(email, password) {
        const response = await this.request.post('/api/verifyLogin', {
            form : { email, password }
        });
        return response;
    }
}

module.exports = VerifyLoginApi;