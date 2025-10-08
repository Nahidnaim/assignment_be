import { faker } from "@faker-js/faker"
import logger from "./logger.js"

export const generatePayload = () => {
  try {
    const payload = {
      user: {
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        address: {
          street: faker.location.streetAddress(),
          city: faker.location.city(),
          country: faker.location.country(),
          zipCode: faker.location.zipCode(),
        },
        age: faker.number.int({ min: 18, max: 80 }),
        username: faker.internet.userName(),
      },
      product: {
        id: faker.string.uuid(),
        name: faker.commerce.productName(),
        price: faker.commerce.price(),
        description: faker.commerce.productDescription(),
        category: faker.commerce.department(),
        inStock: faker.datatype.boolean(),
        rating: faker.number.float({ min: 1, max: 5, fractionDigits: 1 }),
        brand: faker.company.name(),
      },
      timestamp: new Date().toISOString(),
    }

    logger.debug("Payload generated successfully")
    return payload
  } catch (error) {
    logger.error("Error generating payload:", error)
    throw new Error("Failed to generate payload")
  }
}
