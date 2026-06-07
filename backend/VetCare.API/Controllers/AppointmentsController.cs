using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using VetCare.Application.DTOs.Appointments;
using VetCare.Application.Services.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AppointmentsController : ControllerBase
{
    private readonly IAppointmentService _appointmentService;
    private readonly IMapper _mapper;

    public AppointmentsController(IAppointmentService appointmentService, IMapper mapper)
    {
        _appointmentService = appointmentService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AppointmentDto>>> GetAll()
    {
        try
        {
            var appointments = await _appointmentService.GetAllAsync();
            return Ok(_mapper.Map<IEnumerable<AppointmentDto>>(appointments));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener las citas.");
        }
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AppointmentDto>> GetById(int id)
    {
        try
        {
            var appointment = await _appointmentService.GetByIdAsync(id);

            if (appointment is null)
            {
                return NotFound("La cita no existe.");
            }

            return Ok(_mapper.Map<AppointmentDto>(appointment));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener la cita.");
        }
    }

    [HttpGet("pet/{petId:int}")]
    public async Task<ActionResult<IEnumerable<AppointmentDto>>> GetByPetId(int petId)
    {
        try
        {
            var appointments = await _appointmentService.GetAppointmentsByPetIdAsync(petId);
            return Ok(_mapper.Map<IEnumerable<AppointmentDto>>(appointments));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener las citas de la mascota.");
        }
    }

    [HttpGet("veterinarian/{veterinarianId:int}")]
    public async Task<ActionResult<IEnumerable<AppointmentDto>>> GetByVeterinarianId(int veterinarianId)
    {
        try
        {
            var appointments = await _appointmentService.GetAppointmentsByVeterinarianIdAsync(veterinarianId);
            return Ok(_mapper.Map<IEnumerable<AppointmentDto>>(appointments));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener las citas del veterinario.");
        }
    }

    [HttpPost]
    public async Task<ActionResult<AppointmentDto>> Create(CreateAppointmentDto createAppointmentDto)
    {
        try
        {
            var appointment = _mapper.Map<Appointment>(createAppointmentDto);
            var createdAppointment = await _appointmentService.CreateAsync(appointment);
            var appointmentDto = _mapper.Map<AppointmentDto>(createdAppointment);

            return CreatedAtAction(nameof(GetById), new { id = appointmentDto.Id }, appointmentDto);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch (InvalidOperationException exception)
        {
            return BadRequest(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al crear la cita.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateAppointmentDto updateAppointmentDto)
    {
        try
        {
            var appointment = _mapper.Map<Appointment>(updateAppointmentDto);
            await _appointmentService.UpdateAsync(id, appointment);

            return NoContent();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch (InvalidOperationException exception)
        {
            return exception.Message.Contains("no existe", StringComparison.OrdinalIgnoreCase)
                ? NotFound(exception.Message)
                : BadRequest(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al actualizar la cita.");
        }
    }

    [HttpPatch("{id:int}/complete")]
    public async Task<IActionResult> Complete(int id)
    {
        try
        {
            await _appointmentService.CompleteAppointmentAsync(id);
            return NoContent();
        }
        catch (InvalidOperationException exception)
        {
            return NotFound(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al completar la cita.");
        }
    }

    [HttpPatch("{id:int}/cancel")]
    public async Task<IActionResult> Cancel(int id)
    {
        try
        {
            await _appointmentService.CancelAppointmentAsync(id);
            return NoContent();
        }
        catch (InvalidOperationException exception)
        {
            return NotFound(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al cancelar la cita.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            await _appointmentService.DeleteAsync(id);
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al eliminar la cita.");
        }
    }
}
