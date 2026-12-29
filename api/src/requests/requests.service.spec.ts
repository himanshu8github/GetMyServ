import { Test } from "@nestjs/testing";
import { describe, expect, it, vi } from "vitest";
import { CreateRequestDto } from "./create-request.dto.js";
import { RequestsRepository } from "./requests.repository.js";
import { RequestsService } from "./requests.service.js";

describe("RequestsService", () => {
  const repository = {
    findAll: vi.fn(),
    create: vi.fn(),
  };

  async function createService() {
    const moduleRef = await Test.createTestingModule({
      providers: [
        RequestsService,
        { provide: RequestsRepository, useValue: repository },
      ],
    }).compile();

    return moduleRef.get(RequestsService);
  }

  it("creates a request through the repository", async () => {
    const input: CreateRequestDto = {
      title: "Repair a kitchen tap",
      category: "Home services",
      budget: 350,
      currencyCode: "AED",
      city: "Dubai Marina",
    };
    const created = {
      title: input.title,
      category: input.category,
      budget: input.budget,
      currencyCode: input.currencyCode,
      city: input.city,
      id: 1,
      quoteCount: 0,
    };
    repository.create.mockResolvedValue(created);

    const service = await createService();
    await expect(service.create(input)).resolves.toEqual(created);
    expect(repository.create).toHaveBeenCalledWith(input);
  });

  it("lists requests with their quote counts", async () => {
    const requests = [{ id: 1, title: "Repair a kitchen tap", quoteCount: 2 }];
    repository.findAll.mockResolvedValue(requests);

    const service = await createService();
    await expect(service.findAll({})).resolves.toEqual(requests);
    expect(repository.findAll).toHaveBeenCalledWith(undefined);
  });

  it("passes the category filter to the repository", async () => {
    const requests = [{ id: 1, category: "Events", quoteCount: 1 }];
    repository.findAll.mockResolvedValue(requests);

    const service = await createService();
    await expect(service.findAll({ category: "Events" })).resolves.toEqual(
      requests,
    );
    expect(repository.findAll).toHaveBeenCalledWith("Events");
  });
});
