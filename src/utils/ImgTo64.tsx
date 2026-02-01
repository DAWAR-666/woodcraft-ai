export const fileToBase64 = (file:File) => {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        if(typeof(reader.result)==='string')
        resolve(reader.result.split(',')[1])};
    reader.onerror = (error) => reject(error);
  });
};