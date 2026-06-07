using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using VetCare.Application.DTOs.Veterinarians;
using VetCare.Application.Services.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VeterinariansController : ControllerBase
{
    private readonly IVeterinarianService _veterinarianService;
    private readonly IMapper _mapper;

    public VeterinariansController(IVeterinarianService veterinarianService, IMapper mapper)
    {
        _veterinarianService = veterinarianService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<VeterinarianDto>>> GetAll()
    {
        try
        {
            var veterinarians = await _veterinarianService.GetAllAsync();
            return Ok(_mapper.Map<IEnumerable<VeterinarianDto>>(veterinarians));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener los veterinarios.");
        }
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<VeterinarianDto>> GetById(int id)
    {
        try
        {
            var veterinarian = await _veterinarianService.GetByIdAsync(id);

            if (veterinarian is null)
            {
                return NotFound("El veterinario no existe.");
            }

            return Ok(_mapper.Map<VeterinarianDto>(veterinarian));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener el veterinario.");
        }
    }

    [HttpPost]
    public async Task<ActionResult<VeterinarianDto>> Create(CreateVeterinarianDto createVeterinarianDto)
    {
        try
        {
            var veterinarian = _mapper.Map<Veterinarian>(createVeterinarianDto);
            var createdVeterinarian = await _veterinarianService.CreateAsync(veterinarian);
            var veterinarianDto = _mapper.Map<VeterinarianDto>(createdVeterinarian);

            return CreatedAtAction(nameof(GetById), new { id = veterinarianDto.Id }, veterinarianDto);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al crear el veterinario.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateVeterinarianDto updateVeterinarianDto)
    {
        try
        {
            var veterinarian = _mapper.Map<Veterinarian>(updateVeterinarianDto);
            await _veterinarianService.UpdateAsync(id, veterinarian);

            return NoContent();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch (InvalidOperationException exception)
        {
            return NotFound(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al actualizar el veterinario.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            await _veterinarianService.DeleteAsync(id);
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al eliminar el veterinario.");
        }
    }
}
