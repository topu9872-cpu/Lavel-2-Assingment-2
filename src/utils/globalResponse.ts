export const golbasResponse = async (
  res: any,
  massage: string,
  status: number,
  boolean: boolean,
  data?: any,
) => {
  res.status(status).json({
    massage: massage,
    success: boolean,
    data: data,
  });
};
