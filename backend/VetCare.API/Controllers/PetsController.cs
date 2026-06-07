using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using VetCare.Application.DTOs.Pets;
using VetCare.Application.Services.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PetsController : ControllerBase
{
    private readonly IPetService _petService;
    private readonly IMapper _mapper;

    public PetsController(IPetService petService, IMapper mapper)
    {
        _petService = petService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<PetDto>>> GetAll()
    {
        try
        {
            var pets = await _petService.GetAllAsync();
            return Ok(_mapper.Map<IEnumerable<PetDto>>(pets));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener las mascotas.");
        }
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<PetDto>> GetById(int id)
    {
        try
        {
            var pet = await _petService.GetByIdAsync(id);

            if (pet is null)
            {
                return NotFound("La mascota no existe.");
            }

            return Ok(_mapper.Map<PetDto>(pet));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener la mascota.");
        }
    }

    [HttpGet("owner/{ownerId:int}")]
    public async Task<ActionResult<IEnumerable<PetDto>>> GetByOwnerId(int ownerId)
    {
        try
        {
            var pets = await _petService.GetPetsByOwnerIdAsync(ownerId);
            return Ok(_mapper.Map<IEnumerable<PetDto>>(pets));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener las mascotas del propietario.");
        }
    }

    [HttpPost]
    public async Task<ActionResult<PetDto>> Create(CreatePetDto createPetDto)
    {
        try
        {
            var pet = _mapper.Map<Pet>(createPetDto);
            var createdPet = await _petService.CreateAsync(pet);
            var petDto = _mapper.Map<PetDto>(createdPet);

            return CreatedAtAction(nameof(GetById), new { id = petDto.Id }, petDto);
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
            return StatusCode(500, "Ocurrio un error al crear la mascota.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdatePetDto updatePetDto)
    {
        try
        {
            var pet = _mapper.Map<Pet>(updatePetDto);
            await _petService.UpdateAsync(id, pet);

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
            return StatusCode(500, "Ocurrio un error al actualizar la mascota.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            await _petService.DeleteAsync(id);
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al eliminar la mascota.");
        }
    }
}
