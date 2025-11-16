import { currencySymbol } from "@/constant/constant";

export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocation is not supported by this browser.");
    }
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
        );
        const data = await response.json();
        console.log(data);
      } catch (error) {}
      resolve({ lat, lng });
    });
  });
};

export const formatPrice = (price: number) => {
  // const currency = new Intl.NumberFormat("en-US", {
  //   style: "currency",
  //   currency: "USD",
  //   minimumFractionDigits: 0,
  //   maximumFractionDigits: 0,
  // }).format(price);
  // return currency;

  if (price.toString().length > 4) {
    const lastThreeChars = price.toString().slice(-3);
    const restOfChars = price
      .toString()
      .slice(0, -3)
      .replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    return currencySymbol + restOfChars + "," + lastThreeChars;
  } else {
    return (
      currencySymbol + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    );
  }

  // const [integerPart, decimalPart] = price.toString().split(".");
  // const formattedInteger = integerPart
  //   .toString()
  //   .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  // if (decimalPart) {
  //   return `${formattedInteger}.${decimalPart}`;
  // }
  // return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const formatNumber = (num: number) => {
  if (num === null || num === undefined) return;
  if (num <= 100000) {
    return (num / 1000).toFixed(2).replace(/\.0$/, "") + "K";
  } else if (num < 10000000) {
    return (num / 100000).toFixed(2).replace(/\.0$/, "") + "Lakh";
  } else if (num >= 10000000) {
    return (num / 10000000).toFixed(2).replace(/\.0$/, "") + "Cr";
  } else {
    return num.toString();
  }
};
