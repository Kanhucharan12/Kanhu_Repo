using System.Text.Json;

namespace Observation_Api.Models
{
    public class Observation
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public List<DataEntry> Datas { get; set; } = new();
    }

    public class DataEntry
    {
        public DateTimeOffset SamplingTime { get; set; }
        public List<PropertyItem> Properties { get; set; } = new();
    }

    public class PropertyItem
    {
        public JsonElement Value { get; set; }
        public string Label { get; set; } = "";
    }
}
