export const paginate = (data, req, res) => {

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.max(1, Number(req.query.limit) || 10);
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const results = {};

    if (endIndex < data.length) {
        results.next = {
            page: page + 1,
            limit: limit
        }
    };

    if (startIndex > 0) {
        results.previous = {
            page: page - 1,
            limit: limit
        }
    };

    results.results = data.slice(startIndex, endIndex);
    // dataFound(res, results, "Message.")
    res.status(200).json(results);
};

export const orderData = (data, order) => {
    /***
     * Orders data according to the id property in the data objects
     */

    if (order === 'asc') {
        return data.sort((a,b) => a.id - b.id);
    } else if (order === 'desc') {
        return data.sort((a,b) => b.id - a.id);
    };
}

export function formatDate(timestamp) {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  // Get the timezone offset in hours and minutes
  const timezoneOffset = -date.getTimezoneOffset();
  const tzHours = String(Math.floor(Math.abs(timezoneOffset) / 60)).padStart(2,"0");
  const tzMinutes = String(Math.abs(timezoneOffset) % 60).padStart(2, "0");
  const timezone = (timezoneOffset > 0 ? "+" : "-") + tzHours + ":" + tzMinutes;

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds} ${timezone}`;
}
