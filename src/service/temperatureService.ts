class TemperatureService {
  generateTemperature(): number {
    return Math.floor(Math.random() * 45 - 10);
  }
}

export default new TemperatureService();
