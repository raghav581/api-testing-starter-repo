const chai = require("chai");
const chaiHttp = require("chai-http");
const expect = chai.expect;
const app = require("../src/app");

chai.use(chaiHttp);

describe("test suite-1",()=>{

    it("sum of two numbers", ()=>{
        expect(3+9).to.be.equal(12);
    })

    it("should return true if the number is even", ()=>{
        const num = 4;
        expect(num%2).to.be.equal(0);
    })

    it("should return true if the number is odd", ()=>{
        const num = 5;
        expect(num%2).to.be.equal(1);
    })
})

describe("test suite-2",()=>{
    it("should return true if the variable is string", ()=>{
        const num = "3";
        expect(typeof num).to.be.equal("string");
    })

    it("should return true if the variable is number", ()=>{
        const num = 3;
        expect(typeof num).to.be.equal("number");
    })
})

describe("test suite-3",()=>{
    it("should return true if the api is running",async()=>{
        const res = await chai.request(app).get("/");
        expect(res).to.have.status(200);
        expect(res.body.success).to.be.true;
        expect(res.body.message).to.equal("Welcome to the Todo API");
    })

    it("api testing",async()=>{
        const res = await chai.request(app).get("/todos");
        expect(res).to.have.status(200);
        expect(res.body.success).to.be.true;
        expect(res.body.data).to.be.an("array");
    })
})