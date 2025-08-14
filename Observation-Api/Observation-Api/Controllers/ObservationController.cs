using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Observation_Api.Models;
using Observation_Api.Services;

namespace Observation_Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ObservationController : ControllerBase
    {
        private readonly ObservationStore _store;
        public ObservationController(ObservationStore store) => _store = store;

        [HttpGet("GetObservation")]
        public async Task<ActionResult<Observation>> GetAsync()
            => Ok(await _store.GetAsync());

        [HttpPut("UpdateObservation")]
        public async Task<ActionResult<Observation>> PutAsync([FromBody] Observation observation)
        {
            if (observation is null) return BadRequest("Observation payload is required.");
            await _store.SaveAsync(observation);
            return Ok(observation);
        }
    }
}
