export const handler = async (event: any) => {
  console.log("Received Order:", JSON.stringify(event));

  const startTime = Date.now();

  // Simulate processing
  await new Promise(resolve => setTimeout(resolve, 200));

  const endTime = Date.now();

  console.log(`Processing Time: ${endTime - startTime} ms`);

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "Order Processed Successfully"
    })
  };
};
