import {Kafka} from "kafkajs";

export const kafka = new Kafka({
  clientId: "restaurant-order",
  brokers: ["localhost:9092"],
});

export const TOPIC_NAME = "restaurant.orders.created";