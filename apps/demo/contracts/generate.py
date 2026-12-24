from pathlib import Path
import yaml
paths={}
read={'novastack':['pipeline','release','servers'],'xfer':['routes','jobs','events'],'aistd':['create','doctor','standards']}
write={'novastack':['run','publish','reset'],'xfer':['enqueue','retry','reset'],'aistd':['preview','doctor-run','reset']}
for method, table in [('get',read),('post',write)]:
    for p, ops in table.items():
        for op in ops:
            path=f'/api/demo/v1/{p}/{op}'
            spec={'operationId':p+'_'+op.replace('-','_')+'_'+method,'summary':f'{p} {op} (virtual only)','responses':{}}
            for code,desc in [('200','Mock success'),('503','Injected failure')]:
                spec['responses'][code]={'description':desc,'content':{'application/json':{'schema':{'$ref':'#/components/schemas/Envelope'}}}}
            if op=='preview':
                spec['responses']['422']={'description':'Invalid name','content':{'application/json':{'schema':{'$ref':'#/components/schemas/Envelope'}}}}
                spec['requestBody']={'required':True,'content':{'application/json':{'schema':{'type':'object','required':['name','targets'],'properties':{'name':{'type':'string','pattern':'^[a-z][a-z0-9-]{0,47}$'},'targets':{'enum':['api,web','admin']},'api':{'enum':['go','nestjs']},'web':{'enum':['react','vue']},'admin':{'enum':['vben','soybean']}},'additionalProperties':False}}}}
            paths.setdefault(path,{})[method]=spec
doc={'openapi':'3.1.0','info':{'title':'VLB virtual Demo API','version':'1.0.0','description':'Browser-only request semantics. Not a remotely reachable service; no actual transport in this release.'},'servers':[{'url':'https://demo.invalid','description':'Reserved illustrative host; not deployed'}],'paths':paths,'components':{'schemas':{'Envelope':{'type':'object','required':['mock'],'properties':{'mock':{'const':True},'scenario':{'enum':['normal','empty','error']},'data':{},'code':{'type':'string'},'message':{'type':'string'},'reset':{'type':'boolean'},'scope':{'type':'string'}}}}}}
Path(__file__).with_name('openapi.yaml').write_text(yaml.safe_dump(doc,sort_keys=False,allow_unicode=True))
