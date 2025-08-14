using Observation_Api.Models;
using System.Text.Json;

namespace Observation_Api.Services
{
    public class ObservationStore
    {
        private readonly string _filePath;
        private readonly JsonSerializerOptions _jsonOptions = new(JsonSerializerDefaults.Web)
        {
            WriteIndented = true
        };

        public ObservationStore(IWebHostEnvironment env, IConfiguration config)
        {
            var configuredPath = config["DataFilePath"] ?? "App_Data/data.json";
            _filePath = Path.IsPathRooted(configuredPath)
                ? configuredPath
                : Path.Combine(env.ContentRootPath, configuredPath);

            Directory.CreateDirectory(Path.GetDirectoryName(_filePath)!);
            if (!File.Exists(_filePath))
            {
                var seed = new Observation { Id = 1, Name = "New Observation", Datas = new() };
                File.WriteAllText(_filePath, JsonSerializer.Serialize(seed, _jsonOptions));
            }
        }

        public async Task<Observation> GetAsync()
        {
            using var fs = File.OpenRead(_filePath);
            return (await JsonSerializer.DeserializeAsync<Observation>(fs, _jsonOptions))
                   ?? new Observation { Id = 1, Name = "New Observation" };
        }

        public async Task SaveAsync(Observation observation)
        {
            using var fs = File.Create(_filePath);
            await JsonSerializer.SerializeAsync(fs, observation, _jsonOptions);
        }
    }
}
