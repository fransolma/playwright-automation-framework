class ProductApi {
    constructor(request) {
        this.request = request;
    }

    async getProducts(form) {
        const response = await this.request.get("/api/productsList",{form});
        return response;
    }

    async searchProduct(form) {
        const response = await this.request.post("/api/searchProduct", { form });
        return response;
    }
}

module.exports = ProductApi;