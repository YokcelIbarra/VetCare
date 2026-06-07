using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using VetCare.Application.DTOs.MedicalRecords;
using VetCare.Application.Services.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MedicalRecordsController : ControllerBase
{
    private readonly IMedicalRecordService _medicalRecordService;
    private readonly IMapper _mapper;

    public MedicalRecordsController(IMedicalRecordService medicalRecordService, IMapper mapper)
    {
        _medicalRecordService = medicalRecordService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<MedicalRecordDto>>> GetAll()
    {
        try
        {
            var medicalRecords = await _medicalRecordService.GetAllAsync();
            return Ok(_mapper.Map<IEnumerable<MedicalRecordDto>>(medicalRecords));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener las historias medicas.");
        }
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<MedicalRecordDto>> GetById(int id)
    {
        try
        {
            var medicalRecord = await _medicalRecordService.GetByIdAsync(id);

            if (medicalRecord is null)
            {
                return NotFound("La historia medica no existe.");
            }

            return Ok(_mapper.Map<MedicalRecordDto>(medicalRecord));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener la historia medica.");
        }
    }

    [HttpGet("pet/{petId:int}")]
    public async Task<ActionResult<IEnumerable<MedicalRecordDto>>> GetByPetId(int petId)
    {
        try
        {
            var medicalRecords = await _medicalRecordService.GetRecordsByPetIdAsync(petId);
            return Ok(_mapper.Map<IEnumerable<MedicalRecordDto>>(medicalRecords));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener las historias medicas de la mascota.");
        }
    }

    [HttpPost]
    public async Task<ActionResult<MedicalRecordDto>> Create(CreateMedicalRecordDto createMedicalRecordDto)
    {
        try
        {
            var medicalRecord = _mapper.Map<MedicalRecord>(createMedicalRecordDto);
            var createdMedicalRecord = await _medicalRecordService.CreateAsync(medicalRecord);
            var medicalRecordDto = _mapper.Map<MedicalRecordDto>(createdMedicalRecord);

            return CreatedAtAction(nameof(GetById), new { id = medicalRecordDto.Id }, medicalRecordDto);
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
            return StatusCode(500, "Ocurrio un error al crear la historia medica.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateMedicalRecordDto updateMedicalRecordDto)
    {
        try
        {
            var medicalRecord = _mapper.Map<MedicalRecord>(updateMedicalRecordDto);
            await _medicalRecordService.UpdateAsync(id, medicalRecord);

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
            return StatusCode(500, "Ocurrio un error al actualizar la historia medica.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            await _medicalRecordService.DeleteAsync(id);
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al eliminar la historia medica.");
        }
    }
}
